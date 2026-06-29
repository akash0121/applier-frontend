'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Bookmark, ExternalLink, MapPin, Zap, Clock, CheckCircle2 } from 'lucide-react';
import type { Job } from '@/types/job';

export default function JobCard({
  job,
  applied,
  onApply,
  onSave,
  saved,
  applying,
}: {
  job: Job;
  applied: boolean;
  applying: boolean;
  saved: boolean;
  onApply: (job: Job) => void;
  onSave: (job: Job) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="group rounded-card border border-line bg-panel/70 p-5 transition-colors hover:border-signal/30"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md border border-line bg-ink">
          {job.company_logo_url ? (
            <Image
              src={job.company_logo_url}
              alt={job.company_name}
              width={44}
              height={44}
              className="object-cover"
              unoptimized
            />
          ) : (
            <span className="font-display text-sm text-mute">
              {job.company_name?.[0]?.toUpperCase() || '?'}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="truncate font-display text-base font-semibold text-white">
                {job.job_title}
              </h3>
              <p className="truncate text-sm text-mute">{job.company_name}</p>
            </div>
            <button
              onClick={() => onSave(job)}
              className={`shrink-0 rounded-md p-1.5 transition-colors ${
                saved ? 'text-amber' : 'text-mute hover:text-white'
              }`}
              title={saved ? 'Saved' : 'Save for later'}
            >
              <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-3 font-mono text-xs text-mute">
            {job.location && (
              <span className="flex items-center gap-1">
                <MapPin size={12} /> {job.location}
              </span>
            )}
            {job.time_posted && (
              <span className="flex items-center gap-1">
                <Clock size={12} /> {job.time_posted}
              </span>
            )}
            {job.salary_range && <span className="text-signal">{job.salary_range}</span>}
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {job.seniority_level && (
              <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-mute">
                {job.seniority_level}
              </span>
            )}
            {job.employment_type && (
              <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-mute">
                {job.employment_type}
              </span>
            )}
            {job.easy_apply && (
              <span className="flex items-center gap-1 rounded-full border border-signal/30 bg-signal/10 px-2.5 py-0.5 text-[11px] text-signal">
                <Zap size={10} /> Easy Apply
              </span>
            )}
          </div>

          {job.job_description && (
            <p className="mt-3 line-clamp-2 text-sm text-mute/90">{job.job_description}</p>
          )}

          <div className="mt-4 flex items-center gap-2">
            {applied ? (
              <span className="flex items-center gap-1.5 rounded-md bg-white/5 px-3.5 py-2 text-sm font-medium text-signal">
                <CheckCircle2 size={14} /> Tracked
              </span>
            ) : (
              <button
                onClick={() => onApply(job)}
                disabled={applying}
                className="rounded-md bg-signal px-3.5 py-2 text-sm font-semibold text-ink transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {applying ? 'Applying…' : job.easy_apply ? 'Apply' : 'Track & open apply page'}
              </button>
            )}
            <a
              href={job.job_url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 rounded-md border border-line px-3.5 py-2 text-sm text-mute hover:text-white"
            >
              Details <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
