{
  "brand": {
    "name": "CareerVibe",
    "attributes": [
      "trustworthy",
      "motivating",
      "high-clarity",
      "premium-but-approachable",
      "data-driven"
    ],
    "visual_personality": {
      "style": "Clean SaaS dashboard + warm career-coaching tone. Solid surfaces (no transparency), crisp borders, generous whitespace, orange as the action signal, dark-brown hero for emotional weight.",
      "layout_principles": [
        "Desktop-first with persistent left sidebar",
        "Content uses 12-col grid; cards align to a baseline",
        "Bento-style dashboard sections",
        "Mobile uses bottom nav; sidebar becomes drawer"
      ]
    }
  },
  "typography": {
    "font_family": {
      "primary": "Inter",
      "fallback": "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial"
    },
    "google_fonts": {
      "include": true,
      "family": "Inter:wght@400;500;600;700"
    },
    "scale": {
      "h1": "text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight",
      "h2": "text-base md:text-lg font-medium text-muted-foreground",
      "h3": "text-lg font-semibold",
      "section_title": "text-sm font-semibold uppercase tracking-wide text-muted-foreground",
      "body": "text-sm md:text-base text-foreground",
      "caption": "text-xs text-muted-foreground"
    },
    "numbers": {
      "kpi": "tabular-nums",
      "match_percent": "font-semibold tabular-nums"
    }
  },
  "color_system": {
    "notes": [
      "No transparent backgrounds: all cards/panels are solid.",
      "Orange (#F97316) is the primary action + active nav indicator.",
      "Hero uses dark brown (#3D1A00) as a solid background.",
      "Purple/Indigo (#7C3AED) is a limited accent for Career Growth path only.",
      "Green (#16A34A) for success/high match/profile strength.",
      "Page background is #F8F9FA; sidebar is white."
    ],
    "semantic_tokens": {
      "background": "#F8F9FA",
      "foreground": "#111827",
      "card": "#FFFFFF",
      "card_foreground": "#111827",
      "muted": "#F3F4F6",
      "muted_foreground": "#6B7280",
      "border": "#E5E7EB",
      "input": "#E5E7EB",
      "ring": "#F97316",
      "primary": "#F97316",
      "primary_foreground": "#FFFFFF",
      "secondary": "#111827",
      "secondary_foreground": "#FFFFFF",
      "accent": "#FFF7ED",
      "accent_foreground": "#9A3412",
      "hero_bg": "#3D1A00",
      "hero_fg": "#FFF7ED",
      "success": "#16A34A",
      "warning": "#F59E0B",
      "info_indigo": "#7C3AED",
      "destructive": "#DC2626",
      "destructive_foreground": "#FFFFFF"
    },
    "match_score_colors": {
      "high_90_plus": {
        "ring": "#16A34A",
        "bg": "#ECFDF5",
        "text": "#166534"
      },
      "mid_70_89": {
        "ring": "#F97316",
        "bg": "#FFF7ED",
        "text": "#9A3412"
      },
      "low_below_70": {
        "ring": "#9CA3AF",
        "bg": "#F3F4F6",
        "text": "#374151"
      }
    },
    "gradients_and_texture": {
      "allowed_usage": [
        "Decorative hero overlay only (<=20% viewport)",
        "Large section background accents only"
      ],
      "approved_gradients": [
        {
          "name": "hero-warm-overlay",
          "css": "radial-gradient(900px circle at 20% 10%, rgba(249,115,22,0.22), transparent 55%), radial-gradient(700px circle at 80% 30%, rgba(245,158,11,0.18), transparent 60%)",
          "note": "Use on top of solid #3D1A00 hero background. Keep subtle."
        }
      ],
      "noise_overlay": {
        "use": true,
        "css": "background-image: url('data:image/svg+xml,%3Csvg xmlns=\"http://www.w3.org/2000/svg\" width=\"160\" height=\"160\"%3E%3Cfilter id=\"n\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"160\" height=\"160\" filter=\"url(%23n)\" opacity=\"0.06\"/%3E%3C/svg%3E');",
        "note": "Apply to hero and landing sections only; never on reading-heavy card bodies."
      }
    }
  },
  "design_tokens_css": {
    "instructions": "Update /app/frontend/src/index.css :root tokens to match below. Keep shadcn token names; set body font to Inter.",
    "css": ":root {\n  --background: 210 20% 98%; /* #F8F9FA */\n  --foreground: 222 47% 11%; /* #111827 */\n  --card: 0 0% 100%;\n  --card-foreground: 222 47% 11%;\n  --popover: 0 0% 100%;\n  --popover-foreground: 222 47% 11%;\n  --primary: 21 90% 53%; /* #F97316 */\n  --primary-foreground: 0 0% 100%;\n  --secondary: 222 47% 11%;\n  --secondary-foreground: 0 0% 100%;\n  --muted: 220 14% 96%; /* #F3F4F6 */\n  --muted-foreground: 215 16% 47%; /* #6B7280 */\n  --accent: 33 100% 96%; /* #FFF7ED */\n  --accent-foreground: 20 74% 30%; /* #9A3412 */\n  --destructive: 0 84% 50%; /* #DC2626 */\n  --destructive-foreground: 0 0% 100%;\n  --border: 220 13% 91%; /* #E5E7EB */\n  --input: 220 13% 91%;\n  --ring: 21 90% 53%;\n  --radius: 0.75rem;\n\n  /* App-specific tokens */\n  --cv-hero-bg: 22 100% 12%; /* #3D1A00 */\n  --cv-hero-fg: 33 100% 96%; /* #FFF7ED */\n  --cv-indigo: 262 83% 58%; /* #7C3AED */\n  --cv-success: 142 71% 45%; /* #16A34A */\n  --cv-gold: 38 92% 50%; /* #F59E0B */\n\n  /* Shadows */\n  --shadow-sm: 0 1px 2px rgba(17,24,39,0.06);\n  --shadow-md: 0 10px 24px rgba(17,24,39,0.10);\n  --shadow-lg: 0 18px 40px rgba(17,24,39,0.14);\n\n  /* Spacing */\n  --cv-page-x: 24px;\n  --cv-card-pad: 16px;\n}\n\nbody {\n  font-family: Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial;\n}\n\n::selection {\n  background: rgba(249,115,22,0.22);\n}\n"
  },
  "layout_and_grid": {
    "app_shell": {
      "desktop": "Left sidebar fixed (w-72). Main content scrolls. Header inside main content with breadcrumbs + credits.",
      "tablet": "Sidebar collapses to icon-only (w-20) with tooltips; labels hidden.",
      "mobile": "Sidebar becomes Sheet/Drawer; bottom nav bar for primary routes."
    },
    "content_width": {
      "dashboard_max": "max-w-[1200px]",
      "landing_max": "max-w-6xl"
    },
    "grid": {
      "desktop": "12-col grid: gap-6; cards typically span 4/6/8/12",
      "dashboard_sections": [
        "Stats row: 4 cards (col-span-3 each)",
        "3-column section: col-span-5 (Job Matches), col-span-4 (Career Growth), col-span-3 (Skill Gaps)",
        "Courses row: horizontal scroll on mobile"
      ]
    },
    "spacing": {
      "page_padding": "px-4 sm:px-6 lg:px-8 py-6",
      "card_padding": "p-4 sm:p-5",
      "section_gap": "space-y-6",
      "card_gap": "gap-4"
    }
  },
  "components": {
    "component_path": {
      "shadcn_ui": [
        "./components/ui/button",
        "./components/ui/card",
        "./components/ui/badge",
        "./components/ui/tabs",
        "./components/ui/progress",
        "./components/ui/checkbox",
        "./components/ui/input",
        "./components/ui/textarea",
        "./components/ui/select",
        "./components/ui/separator",
        "./components/ui/sheet",
        "./components/ui/dialog",
        "./components/ui/tooltip",
        "./components/ui/scroll-area",
        "./components/ui/dropdown-menu",
        "./components/ui/calendar",
        "./components/ui/sonner"
      ]
    },
    "buttons": {
      "shape": "Rounded (radius 12px via --radius 0.75rem).",
      "variants": {
        "primary": {
          "use": "Main CTAs: Apply Now, Continue, Create Account",
          "tailwind": "bg-primary text-primary-foreground hover:bg-[#EA6A12] focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
          "motion": "hover: translateY(-1px) shadow-sm; active: scale-[0.98]"
        },
        "secondary": {
          "use": "Neutral actions",
          "tailwind": "bg-white border border-border text-foreground hover:bg-muted"
        },
        "ghost": {
          "use": "Sidebar icon buttons, inline actions",
          "tailwind": "hover:bg-muted text-muted-foreground hover:text-foreground"
        }
      },
      "no_transition_all": true,
      "recommended_transition": "transition-colors duration-150"
    },
    "sidebar": {
      "locked_structure": {
        "MAIN": ["Home", "AI Job Match", "Career Path", "AI Career Coach"],
        "TRACKING": ["Saved Jobs", "Job Alerts"],
        "ACCOUNT": ["Profile", "Settings"],
        "bottom_card": "Upgrade to Premium"
      },
      "styles": {
        "bg": "bg-white",
        "border": "border-r border-border",
        "active_item": "bg-[#FFF7ED] text-primary border-l-4 border-l-primary",
        "inactive_item": "text-muted-foreground hover:bg-muted hover:text-foreground",
        "item_shape": "rounded-md",
        "icon": "text-[18px]"
      },
      "collapse_behavior": {
        "tablet": "Hide labels, keep icons centered; show Tooltip on hover.",
        "mobile": "Use Sheet from left; close on navigation."
      }
    },
    "cards": {
      "base": "bg-card border border-border shadow-[var(--shadow-sm)] rounded-xl",
      "header": "flex items-start justify-between gap-3",
      "kpi": "text-2xl font-semibold tabular-nums",
      "meta": "text-xs text-muted-foreground"
    },
    "badges": {
      "verified": "Badge variant=secondary with icon; text-xs",
      "premium": "bg-[#F59E0B] text-white",
      "match": {
        "high": "bg-[#ECFDF5] text-[#166534] border border-[#BBF7D0]",
        "mid": "bg-[#FFF7ED] text-[#9A3412] border border-[#FED7AA]",
        "low": "bg-[#F3F4F6] text-[#374151] border border-[#E5E7EB]"
      }
    },
    "forms": {
      "inputs": {
        "base": "bg-white border-border focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]",
        "helper_text": "text-xs text-muted-foreground",
        "error_text": "text-xs text-red-600"
      },
      "auth_split_panel": {
        "left_panel": "bg-[hsl(var(--cv-hero-bg))] text-[hsl(var(--cv-hero-fg))]",
        "right_panel": "bg-white",
        "layout": "min-h-screen grid grid-cols-1 lg:grid-cols-2"
      }
    },
    "chat": {
      "thread": "ScrollArea with padding; date separators optional",
      "assistant_bubble": "bg-white border border-border text-foreground rounded-2xl rounded-tl-md",
      "user_bubble": "bg-[#FFF7ED] text-[#9A3412] border border-[#FED7AA] rounded-2xl rounded-tr-md",
      "quick_prompts": "horizontal ScrollArea of Button variant=secondary size=sm",
      "usage_meter": "Progress component with label 'Coach credits used'"
    },
    "charts": {
      "library": "recharts",
      "use_cases": [
        "Donut chart for credits usage on /find-jobs",
        "Gauge-like match score (radial) can be approximated with SVG + Progress"
      ],
      "install": "npm i recharts",
      "colors": {
        "donut_primary": "#F97316",
        "donut_muted": "#E5E7EB",
        "donut_success": "#16A34A"
      }
    }
  },
  "page_blueprints": {
    "landing": {
      "hero": {
        "bg": "#3D1A00 with subtle warm radial overlay + optional noise",
        "layout": "Two-column (copy left, product preview right). On mobile: stacked.",
        "cta": "Primary button + secondary outline",
        "trust_row": "3 small stats (e.g., matches found, users, avg time saved)"
      },
      "how_it_works": {
        "structure": "4-step horizontal cards on desktop; vertical on mobile",
        "component": "Card + Badge step number"
      },
      "choose_your_path": {
        "structure": "3 cards with icons; one highlighted with orange border",
        "cta": "Start this path"
      },
      "testimonials": {
        "structure": "3 testimonial cards with Avatar + role + quote",
        "note": "Use real photos; keep cards solid white"
      }
    },
    "dashboard": {
      "header": "Breadcrumb + page title left; credits pill right",
      "stats_row": "4 KPI cards: Match Score (gauge), Top Skills, Experience, Visibility",
      "three_column": "Job Matches list, Career Growth card (indigo accent), Skill Gaps list",
      "courses": "Row of course cards with progress bars"
    },
    "jobs": {
      "filters": "Search + location + work type Select; chips for skills",
      "job_card": "Logo square, title, verified badge, meta row, salary, match badge, why it matches, missing skills chips, Apply Now button + Save",
      "save_toast": "Use sonner: 'Saved job' / 'Removed from saved'"
    },
    "career_growth_onboarding": {
      "five_situations": "Selectable cards (RadioGroup) with indigo icon accents",
      "popular_paths": "Card grid with role titles + time estimate",
      "continue": "Primary button fixed at bottom on mobile"
    },
    "career_growth_setup": {
      "resume_gate": "Two large cards: Upload Resume vs Build Resume; upload uses Input type=file",
      "note": "Show privacy note + supported formats"
    },
    "career_path": {
      "progress_flow": "Vertical stepper-like list (custom) with status badges",
      "role_insights": "Card with tabs: Overview, Salary, Responsibilities",
      "skill_gaps": "Chips + progress bars",
      "learning_roadmap": "Course cards with progress",
      "next_actions": "Checklist with Checkbox"
    },
    "find_jobs": {
      "credits_overview": "Card with total credits, used, remaining; donut chart",
      "job_listings": "Same job card component as /jobs"
    },
    "ai_coach": {
      "top_bar": "Coach title + small usage meter + 'New chat' button",
      "quick_prompts": "Prompt chips row",
      "composer": "Textarea + send button; show remaining credits",
      "message_actions": "Copy, thumbs up/down (ghost buttons)"
    },
    "saved_jobs": {
      "tabs": "Tabs: All, Interested, Shortlisted, Applied",
      "job_cards": "Checkbox left + job card content; bulk actions bar appears when any selected"
    },
    "auth": {
      "signup_login": "Split panel; left dark brown with logo + benefits list; right form",
      "form": "Use shadcn Form + Input; show password strength meter (Progress)"
    },
    "welcome": {
      "goal_selection": "3 cards: Find Jobs, Grow Career, Build Resume; one selected; Continue CTA"
    }
  },
  "motion_and_microinteractions": {
    "principles": [
      "Use motion to confirm actions and guide attention; keep durations short.",
      "No universal transition: never use transition-all."
    ],
    "durations": {
      "hover": "150ms",
      "panel": "220ms",
      "toast": "sonner defaults"
    },
    "patterns": {
      "card_hover": "hover:shadow-[var(--shadow-md)] hover:-translate-y-[1px] transition-shadow duration-150",
      "sidebar_active": "Active item has left border + subtle background; animate background-color only",
      "loading": "Use Skeleton for lists and cards",
      "empty_states": "Illustration + single CTA; keep copy short"
    },
    "optional_library": {
      "framer_motion": {
        "use": "Entrance animations for landing sections + chat message appear",
        "install": "npm i framer-motion",
        "note": "Use sparingly; avoid animating layout on every render"
      }
    }
  },
  "accessibility": {
    "requirements": [
      "WCAG AA contrast for text on all surfaces",
      "Visible focus rings (ring uses orange)",
      "Keyboard navigable sidebar + tabs + chat composer",
      "Use aria-label for icon-only buttons",
      "Respect prefers-reduced-motion (disable non-essential animations)"
    ]
  },
  "testing": {
    "data_testid_rules": {
      "must_apply_to": [
        "buttons",
        "links",
        "inputs",
        "tabs",
        "sidebar nav items",
        "job cards actions (save/apply)",
        "credits display",
        "match score display",
        "toast triggers",
        "file upload"
      ],
      "convention": "kebab-case describing role, e.g., 'sidebar-nav-ai-job-match', 'job-card-apply-button', 'credits-pill', 'ai-coach-send-button'"
    }
  },
  "image_urls": {
    "landing_testimonials": [
      {
        "url": "https://images.pexels.com/photos/36765719/pexels-photo-36765719.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        "description": "Team meeting photo for testimonial section (crop to square for Avatar).",
        "category": "testimonials"
      },
      {
        "url": "https://images.pexels.com/photos/7658280/pexels-photo-7658280.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        "description": "Multicultural team photo for testimonial section (use as card image or avatar crops).",
        "category": "testimonials"
      }
    ],
    "landing_hero_background_optional": [
      {
        "url": "https://images.unsplash.com/photo-1604079628040-94301bb21b91?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
        "description": "Soft abstract background texture (use very subtly as decorative overlay; do not reduce readability).",
        "category": "hero-decor"
      }
    ],
    "resume_gate_or_blog": [
      {
        "url": "https://images.pexels.com/photos/4101343/pexels-photo-4101343.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        "description": "Resume + laptop flatlay for Career Growth Setup / Resume Gate illustration.",
        "category": "resume"
      },
      {
        "url": "https://images.pexels.com/photos/669228/pexels-photo-669228.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        "description": "Minimal workspace for landing secondary section or empty state.",
        "category": "workspace"
      }
    ]
  },
  "instructions_to_main_agent": {
    "global": [
      "Remove default CRA App.css centering patterns; do not use .App { text-align:center }.",
      "Set Inter as the global font via index.css and ensure Google Fonts import in index.html or CSS.",
      "Update shadcn CSS variables in index.css to match the semantic tokens above.",
      "Use solid card backgrounds only; no glass/transparent panels.",
      "Implement desktop-first sidebar with locked nav structure; collapse to icon-only on tablet; mobile uses bottom nav.",
      "Use Lucide Sparkles icon in orange for the logo.",
      "Use sonner for toasts (credits deducted, job saved, applied, upload success/fail).",
      "All interactive and key informational elements must include data-testid attributes (kebab-case)."
    ],
    "component_build_notes_js": [
      "This repo uses .jsx; create components in .jsx and use named exports for components.",
      "Pages should be default exports.",
      "Prefer shadcn components from ./components/ui/* for inputs, tabs, dialogs, sheets, etc."
    ],
    "mobile_first_responsive": [
      "Even though desktop-first, ensure mobile layouts: stack columns, convert tables to cards, use horizontal scroll for dense rows.",
      "Bottom nav on mobile: Home, Jobs, Career Path, Coach, Saved."
    ]
  },
  "appendix_general_ui_ux_design_guidelines": "<General UI UX Design Guidelines>  \n    - You must **not** apply universal transition. Eg: `transition: all`. This results in breaking transforms. Always add transitions for specific interactive elements like button, input excluding transforms\n    - You must **not** center align the app container, ie do not add `.App { text-align: center; }` in the css file. This disrupts the human natural reading flow of text\n   - NEVER: use AI assistant Emoji characters like`🤖🧠💭💡🔮🎯📚🎭🎬🎪🎉🎊🎁🎀🎂🍰🎈🎨🎰💰💵💳🏦💎🪙💸🤑📊📈📉💹🔢🏆🥇 etc for icons. Always use **FontAwesome cdn** or **lucid-react** library already installed in the package.json\n\n **GRADIENT RESTRICTION RULE**\nNEVER use dark/saturated gradient combos (e.g., purple/pink) on any UI element.  Prohibited gradients: blue-500 to purple 600, purple 500 to pink-500, green-500 to blue-500, red to pink etc\nNEVER use dark gradients for logo, testimonial, footer etc\nNEVER let gradients cover more than 20% of the viewport.\nNEVER apply gradients to text-heavy content or reading areas.\nNEVER use gradients on small UI elements (<100px width).\nNEVER stack multiple gradient layers in the same viewport.\n\n**ENFORCEMENT RULE:**\n    • Id gradient area exceeds 20% of viewport OR affects readability, **THEN** use solid colors\n\n**How and where to use:**\n   • Section backgrounds (not content backgrounds)\n   • Hero section header content. Eg: dark to light to dark color\n   • Decorative overlays and accent elements only\n   • Hero section with 2-3 mild color\n   • Gradients creation can be done for any angle say horizontal, vertical or diagonal\n\n- For AI chat, voice application, **do not use purple color. Use color like light green, ocean blue, peach orange etc**\n\n</Font Guidelines>\n\n- Every interaction needs micro-animations - hover states, transitions, parallax effects, and entrance animations. Static = dead. \n   \n- Use 2-3x more spacing than feels comfortable. Cramped designs look cheap.\n\n- Subtle grain textures, noise overlays, custom cursors, selection states, and loading animations: separates good from extraordinary.\n   \n- Before generating UI, infer the visual style from the problem statement (palette, contrast, mood, motion) and immediately instantiate it by setting global design tokens (primary, secondary/accent, background, foreground, ring, state colors), rather than relying on any library defaults. Don't make the background dark as a default step, always understand problem first and define colors accordingly\n    Eg: - if it implies playful/energetic, choose a colorful scheme\n           - if it implies monochrome/minimal, choose a black–white/neutral scheme\n\n**Component Reuse:**\n\t- Prioritize using pre-existing components from src/components/ui when applicable\n\t- Create new components that match the style and conventions of existing components when needed\n\t- Examine existing components to understand the project's component patterns before creating new ones\n\n**IMPORTANT**: Do not use HTML based component like dropdown, calendar, toast etc. You **MUST** always use `/app/frontend/src/components/ui/ ` only as a primary components as these are modern and stylish component\n\n**Best Practices:**\n\t- Use Shadcn/UI as the primary component library for consistency and accessibility\n\t- Import path: ./components/[component-name]\n\n**Export Conventions:**\n\t- Components MUST use named exports (export const ComponentName = ...)\n\t- Pages MUST use default exports (export default function PageName() {...})\n\n**Toasts:**\n  - Use `sonner` for toasts\"\n  - Sonner component are located in `/app/src/components/ui/sonner.tsx`\n\nUse 2–4 color gradients, subtle textures/noise overlays, or CSS-based noise to avoid flat visuals.\n</General UI UX Design Guidelines>"
}
