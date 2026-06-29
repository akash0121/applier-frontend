'use client';

import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';

export interface SearchParams {
  job_title: string;
  location: string;
  experience_level?: string;
  employment_type?: string;
  work_arrangement?: string;
  posted_within?: string;
  easy_apply?: boolean;
  jobs_entries: number;
}

const EXPERIENCE = ['', 'Intern', 'Assistant', 'Junior', 'Mid-Senior', 'Director', 'Executive'];
const EMPLOYMENT = ['', 'Full-time', 'Part-time', 'Contract', 'Temporary', 'Volunteer', 'Internship', 'Other'];
const ARRANGEMENT = ['', 'On-site', 'Remote', 'Hybrid'];
const POSTED = ['', 'Any Time', 'Past 24 hours', 'Past Week', 'Past Month'];

export default function SearchForm({
  onSearch,
  searching,
}: {
  onSearch: (params: SearchParams) => void;
  searching: boolean;
}) {
  const [jobTitle, setJobTitle] = useState('Software Engineer');
  const [location, setLocation] = useState('Remote');
  const [experience, setExperience] = useState('');
  const [employment, setEmployment] = useState('');
  const [arrangement, setArrangement] = useState('');
  const [posted, setPosted] = useState('');
  const [easyApply, setEasyApply] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    onSearch({
      job_title: jobTitle,
      location,
      experience_level: experience || undefined,
      employment_type: employment || undefined,
      work_arrangement: arrangement || undefined,
      posted_within: posted || undefined,
      easy_apply: easyApply || undefined,
      jobs_entries: 25,
    });
  }

  const selectCls =
    'rounded-md border border-line bg-ink px-3 py-2 text-sm text-white outline-none focus:border-signal';

  return (
    <form onSubmit={submit} className="rounded-card border border-line bg-panel/70 p-5">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-mute" size={16} />
          <input
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="Job title, e.g. Frontend Engineer"
            required
            className="w-full rounded-md border border-line bg-ink py-2.5 pl-9 pr-3 text-sm text-white outline-none focus:border-signal"
          />
        </div>
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location, e.g. Remote / New York"
          className="flex-1 rounded-md border border-line bg-ink px-3 py-2.5 text-sm text-white outline-none focus:border-signal"
        />
        <button
          disabled={searching}
          className="flex items-center justify-center gap-2 rounded-md bg-signal px-5 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {searching ? <Loader2 size={15} className="animate-spin" /> : <Search size={15} />}
          {searching ? 'Scraping LinkedIn…' : 'Search'}
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <select value={experience} onChange={(e) => setExperience(e.target.value)} className={selectCls}>
          {EXPERIENCE.map((v) => (
            <option key={v} value={v}>
              {v || 'Any experience'}
            </option>
          ))}
        </select>
        <select value={employment} onChange={(e) => setEmployment(e.target.value)} className={selectCls}>
          {EMPLOYMENT.map((v) => (
            <option key={v} value={v}>
              {v || 'Any employment type'}
            </option>
          ))}
        </select>
        <select value={arrangement} onChange={(e) => setArrangement(e.target.value)} className={selectCls}>
          {ARRANGEMENT.map((v) => (
            <option key={v} value={v}>
              {v || 'On-site / Remote / Hybrid'}
            </option>
          ))}
        </select>
        <select value={posted} onChange={(e) => setPosted(e.target.value)} className={selectCls}>
          {POSTED.map((v) => (
            <option key={v} value={v}>
              {v || 'Any time'}
            </option>
          ))}
        </select>
        <label className="flex items-center gap-2 rounded-md border border-line px-3 py-2 text-sm text-mute">
          <input
            type="checkbox"
            checked={easyApply}
            onChange={(e) => setEasyApply(e.target.checked)}
            className="accent-signal"
          />
          Easy Apply only
        </label>
      </div>
    </form>
  );
}
