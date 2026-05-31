"""CareerVibe Backend API Test Suite"""
import requests
import sys
from datetime import datetime

# Backend URL from environment
BASE_URL = "https://cv-match-9.preview.emergentagent.com"

class CareerVibeAPITester:
    def __init__(self):
        self.base_url = BASE_URL
        self.token = None
        self.user_id = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_email = f"test_{datetime.now().strftime('%H%M%S')}@test.com"
        self.test_password = "password123"
        self.job_id = None
        
    def log(self, message, status="INFO"):
        prefix = {
            "PASS": "✅",
            "FAIL": "❌",
            "INFO": "🔍",
            "WARN": "⚠️"
        }.get(status, "ℹ️")
        print(f"{prefix} {message}")
    
    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if self.token and not headers:
            test_headers['Authorization'] = f'Bearer {self.token}'
        elif headers:
            test_headers.update(headers)
        
        self.tests_run += 1
        self.log(f"Testing {name}...", "INFO")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)
            
            success = response.status_code == expected_status
            
            if success:
                self.tests_passed += 1
                self.log(f"PASSED - {name} (Status: {response.status_code})", "PASS")
                try:
                    return True, response.json()
                except:
                    return True, {}
            else:
                self.log(f"FAILED - {name} (Expected {expected_status}, got {response.status_code})", "FAIL")
                try:
                    self.log(f"Response: {response.json()}", "WARN")
                except:
                    self.log(f"Response: {response.text[:200]}", "WARN")
                return False, {}
        
        except Exception as e:
            self.log(f"FAILED - {name} (Error: {str(e)})", "FAIL")
            return False, {}
    
    def test_health(self):
        """Test health check endpoint"""
        return self.run_test("Health Check", "GET", "/api/health", 200)
    
    def test_signup(self):
        """Test user signup"""
        success, response = self.run_test(
            "User Signup",
            "POST",
            "/api/auth/signup",
            200,
            data={
                "full_name": "Test User",
                "email": self.test_email,
                "password": self.test_password
            }
        )
        
        if success and 'access_token' in response:
            self.token = response['access_token']
            self.user_id = response.get('user', {}).get('id')
            self.log(f"Token obtained: {self.token[:20]}...", "INFO")
            return True
        return False
    
    def test_login(self):
        """Test user login with existing account"""
        success, response = self.run_test(
            "User Login",
            "POST",
            "/api/auth/login",
            200,
            data={
                "email": "alex@test.com",
                "password": "password123"
            }
        )
        
        if success and 'access_token' in response:
            # Store token for subsequent tests
            backup_token = self.token
            self.token = response['access_token']
            self.log(f"Login successful for alex@test.com", "INFO")
            # Restore original token
            self.token = backup_token
            return True
        return False
    
    def test_get_me(self):
        """Test get current user"""
        success, response = self.run_test(
            "Get Current User",
            "GET",
            "/api/auth/me",
            200
        )
        
        if success:
            self.log(f"User: {response.get('full_name')} ({response.get('email')})", "INFO")
            self.log(f"Credits: {response.get('credits')}, Resume: {response.get('resume_uploaded')}", "INFO")
        return success
    
    def test_get_jobs(self):
        """Test get jobs endpoint"""
        success, response = self.run_test(
            "Get Jobs (All)",
            "GET",
            "/api/jobs?tab=all&sort_by=best_match",
            200
        )
        
        if success:
            jobs = response.get('jobs', [])
            self.log(f"Found {len(jobs)} jobs", "INFO")
            if jobs:
                self.job_id = jobs[0].get('id')
                self.log(f"Sample job: {jobs[0].get('title')} at {jobs[0].get('company')}", "INFO")
        return success
    
    def test_get_jobs_filtered(self):
        """Test get jobs with filters"""
        # Test work type filter
        success1, _ = self.run_test(
            "Get Jobs (Remote)",
            "GET",
            "/api/jobs?work_type=remote",
            200
        )
        
        # Test tab filter
        success2, _ = self.run_test(
            "Get Jobs (High Match)",
            "GET",
            "/api/jobs?tab=high_match",
            200
        )
        
        return success1 and success2
    
    def test_save_job(self):
        """Test save job"""
        if not self.job_id:
            self.log("No job_id available, skipping save test", "WARN")
            return True
        
        success, response = self.run_test(
            "Save Job",
            "POST",
            f"/api/jobs/{self.job_id}/save",
            200
        )
        
        if success:
            self.log(f"Job saved: {response.get('saved')}", "INFO")
        return success
    
    def test_get_saved_jobs(self):
        """Test get saved jobs"""
        success, response = self.run_test(
            "Get Saved Jobs",
            "GET",
            "/api/jobs/saved",
            200
        )
        
        if success:
            jobs = response.get('jobs', [])
            counts = response.get('counts', {})
            self.log(f"Saved jobs: {len(jobs)}, Counts: {counts}", "INFO")
        return success
    
    def test_apply_job(self):
        """Test apply to job"""
        if not self.job_id:
            self.log("No job_id available, skipping apply test", "WARN")
            return True
        
        success, response = self.run_test(
            "Apply to Job",
            "POST",
            f"/api/jobs/{self.job_id}/apply",
            200
        )
        
        if success:
            self.log(f"Credits deducted: {response.get('credits_deducted')}", "INFO")
            self.log(f"New credits: {response.get('new_credits')}", "INFO")
        return success
    
    def test_get_credits(self):
        """Test get credits"""
        success, response = self.run_test(
            "Get Credits",
            "GET",
            "/api/credits",
            200
        )
        
        if success:
            self.log(f"Credits: {response.get('credits')}/{response.get('total')}", "INFO")
            self.log(f"Used: {response.get('used')}", "INFO")
        return success
    
    def test_add_credits(self):
        """Test add credits (referral bonus)"""
        success, response = self.run_test(
            "Add Credits",
            "POST",
            "/api/credits/add?amount=100",
            200
        )
        
        if success:
            self.log(f"Credits added: {response.get('credits_added')}", "INFO")
            self.log(f"New balance: {response.get('new_balance')}", "INFO")
        return success
    
    def test_get_profile(self):
        """Test get profile"""
        success, response = self.run_test(
            "Get Profile",
            "GET",
            "/api/profile",
            200
        )
        
        if success and response:
            self.log(f"Profile: {response.get('full_name')}", "INFO")
        return success
    
    def test_update_profile(self):
        """Test update profile"""
        success, response = self.run_test(
            "Update Profile",
            "PUT",
            "/api/profile",
            200,
            data={
                "target_role": "Senior Product Manager",
                "goals": "Grow to leadership role"
            }
        )
        return success
    
    def test_complete_onboarding(self):
        """Test complete onboarding"""
        # Using form data - need to send as form
        import requests
        url = f"{self.base_url}/api/onboarding/complete"
        headers = {'Authorization': f'Bearer {self.token}'}
        
        self.tests_run += 1
        self.log("Testing Complete Onboarding...", "INFO")
        
        try:
            response = requests.post(
                url,
                data={
                    'goals': 'Career growth',
                    'current_situation': 'Looking for new opportunities',
                    'target_role': 'Product Manager'
                },
                headers=headers,
                timeout=10
            )
            
            if response.status_code == 200:
                self.tests_passed += 1
                self.log("PASSED - Complete Onboarding", "PASS")
                return True
            else:
                self.log(f"FAILED - Complete Onboarding (Status: {response.status_code})", "FAIL")
                return False
        except Exception as e:
            self.log(f"FAILED - Complete Onboarding (Error: {str(e)})", "FAIL")
            return False
    
    def test_get_career_path(self):
        """Test get career path"""
        success, response = self.run_test(
            "Get Career Path",
            "GET",
            "/api/career-path",
            200
        )
        
        if success:
            self.log(f"Current: {response.get('current_role')}, Target: {response.get('target_role')}", "INFO")
        return success
    
    def test_update_target_role(self):
        """Test update target role"""
        import requests
        url = f"{self.base_url}/api/career-path/target-role"
        headers = {'Authorization': f'Bearer {self.token}'}
        
        self.tests_run += 1
        self.log("Testing Update Target Role...", "INFO")
        
        try:
            response = requests.put(
                url,
                data={'target_role': 'VP of Product'},
                headers=headers,
                timeout=10
            )
            
            if response.status_code == 200:
                self.tests_passed += 1
                self.log("PASSED - Update Target Role", "PASS")
                return True
            else:
                self.log(f"FAILED - Update Target Role (Status: {response.status_code})", "FAIL")
                return False
        except Exception as e:
            self.log(f"FAILED - Update Target Role (Error: {str(e)})", "FAIL")
            return False
    
    def test_get_courses(self):
        """Test get courses"""
        success, response = self.run_test(
            "Get Courses",
            "GET",
            "/api/courses",
            200
        )
        
        if success:
            courses = response.get('courses', [])
            self.log(f"Found {len(courses)} courses", "INFO")
        return success
    
    def test_coach_chat(self):
        """Test AI coach chat"""
        success, response = self.run_test(
            "AI Coach Chat",
            "POST",
            "/api/coach/chat",
            200,
            data={
                "message": "What are the best career paths for me?",
                "session_id": "test-session"
            }
        )
        
        if success:
            self.log(f"AI Response length: {len(response.get('response', ''))}", "INFO")
            self.log(f"Questions used: {response.get('questions_today')}", "INFO")
        return success
    
    def test_get_coach_messages(self):
        """Test get coach messages"""
        success, response = self.run_test(
            "Get Coach Messages",
            "GET",
            "/api/coach/messages",
            200
        )
        
        if success:
            messages = response.get('messages', [])
            self.log(f"Found {len(messages)} messages", "INFO")
        return success
    
    def run_all_tests(self):
        """Run all tests in sequence"""
        print("\n" + "="*60)
        print("🚀 CareerVibe Backend API Test Suite")
        print("="*60 + "\n")
        
        # Health check
        self.test_health()
        
        # Auth tests
        print("\n📝 Authentication Tests")
        print("-" * 60)
        if not self.test_signup():
            print("\n❌ Signup failed - cannot continue with authenticated tests")
            return False
        
        self.test_login()
        self.test_get_me()
        
        # Jobs tests
        print("\n💼 Jobs Tests")
        print("-" * 60)
        self.test_get_jobs()
        self.test_get_jobs_filtered()
        self.test_save_job()
        self.test_get_saved_jobs()
        self.test_apply_job()
        
        # Credits tests
        print("\n⚡ Credits Tests")
        print("-" * 60)
        self.test_get_credits()
        self.test_add_credits()
        
        # Profile tests
        print("\n👤 Profile Tests")
        print("-" * 60)
        self.test_get_profile()
        self.test_update_profile()
        self.test_complete_onboarding()
        
        # Career path tests
        print("\n📈 Career Path Tests")
        print("-" * 60)
        self.test_get_career_path()
        self.test_update_target_role()
        self.test_get_courses()
        
        # AI Coach tests
        print("\n🤖 AI Coach Tests")
        print("-" * 60)
        self.test_coach_chat()
        self.test_get_coach_messages()
        
        # Summary
        print("\n" + "="*60)
        print("📊 Test Summary")
        print("="*60)
        print(f"Total Tests: {self.tests_run}")
        print(f"Passed: {self.tests_passed} ✅")
        print(f"Failed: {self.tests_run - self.tests_passed} ❌")
        print(f"Success Rate: {(self.tests_passed/self.tests_run*100):.1f}%")
        print("="*60 + "\n")
        
        return self.tests_passed == self.tests_run

def main():
    tester = CareerVibeAPITester()
    success = tester.run_all_tests()
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())
