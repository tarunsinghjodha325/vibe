import React from 'react';
import { MapPin, Clock, Bookmark, BookmarkCheck, ExternalLink, CheckCircle, XCircle } from 'lucide-react';

export const MatchScoreCircle = ({ score, size = 56 }) => {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  let color = '#9CA3AF';
  if (score >= 90) color = '#16A34A';
  else if (score >= 70) color = '#F97316';

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="#E5E7EB" strokeWidth="5" />
        <circle
          cx={size/2} cy={size/2} r={radius} fill="none"
          stroke={color} strokeWidth="5"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <span
        className="absolute text-xs font-bold"
        style={{ color, fontSize: size < 50 ? '11px' : '13px' }}
      >
        {score}%
      </span>
    </div>
  );
};

export const JobCard = ({ job, onSave, onApply, showCheckbox = false, onCheckChange }) => {
  const score = job.match_score || job.matchScore || 0;
  let scoreColor = 'text-gray-500';
  let scoreBg = 'bg-gray-50 border-gray-200';
  if (score >= 90) { scoreColor = 'text-green-700'; scoreBg = 'bg-green-50 border-green-200'; }
  else if (score >= 70) { scoreColor = 'text-orange-700'; scoreBg = 'bg-orange-50 border-orange-200'; }

  const dayText = job.posted_days === 1 ? '1 day ago' : job.posted_days ? `${job.posted_days} days ago` : 'Recently';
  const savedAt = job.saved_at ? new Date(job.saved_at) : null;
  const savedText = savedAt ? `${Math.floor((Date.now() - savedAt.getTime()) / 86400000)} days ago` : '';

  return (
    <div
      className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow duration-150 group"
      data-testid={`job-card-${job.id}`}
    >
      <div className="flex gap-3">
        {showCheckbox && (
          <input type="checkbox" className="mt-1 accent-orange-500" onChange={e => onCheckChange?.(e.target.checked)} />
        )}
        {/* Company Logo */}
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-white text-sm font-bold"
          style={{ backgroundColor: job.company_color || '#6B7280' }}
        >
          {job.company?.[0] || '?'}
        </div>

        <div className="flex-1 min-w-0">
          {/* Top row */}
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h3 className="font-semibold text-gray-900 text-sm">{job.title}</h3>
                {job.is_applied && (
                  <span className="text-[9px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full font-medium">Applied</span>
                )}
              </div>
              <div className="flex items-center gap-1 mt-0.5 flex-wrap">
                <span className="text-sm text-blue-600 font-medium">{job.company}</span>
                {job.company_verified && (
                  <span className="text-blue-500" title="Verified">
                    <CheckCircle className="w-3 h-3" />
                  </span>
                )}
                {job.location && (
                  <span className="text-xs text-gray-500 flex items-center gap-0.5">
                    <MapPin className="w-3 h-3" /> {job.location}
                  </span>
                )}
                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{job.work_type}</span>
              </div>
            </div>
            {/* Match Score */}
            <div className={`flex-shrink-0 text-center border rounded-lg px-2 py-1 ${scoreBg}`}>
              <div className={`text-lg font-bold ${scoreColor}`}>{score}%</div>
              <div className="text-[9px] text-gray-500">Match</div>
            </div>
          </div>

          {/* Meta row */}
          <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-500">
            {job.experience && <span>{job.experience}</span>}
            {job.salary_display && <span className="font-medium text-gray-700">{job.salary_display}</span>}
          </div>

          {/* Description */}
          {job.description && (
            <p className="text-xs text-gray-600 mt-1.5 line-clamp-2">{job.description}</p>
          )}

          {/* Why it matches */}
          {job.matching_skills?.length > 0 && (
            <div className="mt-2">
              <p className="text-[10px] font-medium text-gray-500 mb-1">Why it's a great match</p>
              <div className="flex flex-wrap gap-1">
                {job.matching_skills.slice(0, 3).map(s => (
                  <span key={s} className="flex items-center gap-0.5 text-[10px] text-green-700 bg-green-50 px-1.5 py-0.5 rounded">
                    <CheckCircle className="w-2.5 h-2.5" /> {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Missing skills */}
          {job.missing_skills_list?.length > 0 && (
            <div className="mt-1.5 flex items-center gap-1 flex-wrap">
              <span className="text-[10px] text-gray-500">Missing:</span>
              {job.missing_skills_list.slice(0, 3).map(s => (
                <span key={s} className="text-[10px] text-orange-700 bg-orange-50 border border-orange-200 px-1.5 py-0.5 rounded-full">
                  {s}
                </span>
              ))}
            </div>
          )}

          {/* Tags */}
          {job.tags?.length > 0 && !job.matching_skills?.length && (
            <div className="mt-1.5 flex flex-wrap gap-1">
              {job.tags.slice(0, 4).map(t => (
                <span key={t} className="text-[10px] text-gray-600 bg-gray-100 px-1.5 py-0.5 rounded">{t}</span>
              ))}
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-gray-400">
                {savedAt ? `Saved ${savedText}` : dayText}
              </span>
              {job.company_careers && (
                <span className="text-[10px] text-gray-400">via {job.company_careers}</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onSave?.(job.id)}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors duration-150"
                data-testid={`job-card-save-${job.id}`}
              >
                {job.is_saved ? (
                  <BookmarkCheck className="w-4 h-4 text-orange-500" />
                ) : (
                  <Bookmark className="w-4 h-4 text-gray-400" />
                )}
              </button>
              <button
                onClick={() => onApply?.(job)}
                disabled={job.is_applied}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-150 ${
                  job.is_applied
                    ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                    : 'bg-orange-500 text-white hover:bg-orange-600'
                }`}
                data-testid={`job-card-apply-${job.id}`}
              >
                {job.is_applied ? 'Applied' : 'Apply Now'}
                {!job.is_applied && <ExternalLink className="w-3 h-3" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
