'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import { AlertTriangle, FileWarning } from 'lucide-react';
import { api, getErrorMessage } from '@/lib/api';
import SearchForm, { SearchParams } from '@/components/SearchForm';
import JobCard from '@/components/JobCard';
import type { Job, Resume } from '@/types/job';

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState('');
  const [resume, setResume] = useState<Resume | null>(null);
  const [resumeChecked, setResumeChecked] = useState(false);
  const [appliedJobIds, setAppliedJobIds] = useState<Set<string>>(new Set());
  const [savedJobIds, setSavedJobIds] = useState<Set<string>>(new Set());
  const [applyingId, setApplyingId] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    api.get('/resume').then(({ data }) => {
      setResume(data.resume);
      setResumeChecked(true);
    });
    api.get('/applications').then(({ data }) => {
      setAppliedJobIds(new Set(data.applications.map((a: { job: Job }) => a.job._id)));
    });
    api.get('/saved').then(({ data }) => {
      setSavedJobIds(new Set(data.savedJobs.map((s: { job: Job }) => s.job._id)));
    });
    api.get('/jobs').then(({ data }) => setJobs(data.jobs));
  }, []);

  async function handleSearch(params: SearchParams) {
    setSearching(true);
    setError('');
    try {
      const { data } = await api.post('/jobs/search', params);
      setJobs(data.jobs);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSearching(false);
    }
  }

  async function handleApply(job: Job) {
    if (!resume) {
      router.push('/resume');
      return;
    }
    setApplyingId(job._id);
    try {
      const { data } = await api.post('/applications', { jobId: job._id });
      setAppliedJobIds((prev) => new Set(prev).add(job._id));
      if (data.application.manualApplyRequired) {
        window.open(job.apply_url || job.job_url, '_blank');
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setApplyingId(null);
    }
  }

  async function handleSave(job: Job) {
    try {
      await api.post('/saved', { jobId: job._id });
      setSavedJobIds((prev) => new Set(prev).add(job._id));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-2xl font-semibold text-white">Find your next role</h1>
        <p className="text-sm text-mute">
          Searches run live against LinkedIn through the Apify scraper actor.
        </p>
      </div>

      {resumeChecked && !resume && (
        <button
          onClick={() => router.push('/resume')}
          className="mb-5 flex w-full items-center gap-3 rounded-card border border-amber/30 bg-amber/5 p-4 text-left transition-colors hover:border-amber/50"
        >
          <FileWarning className="shrink-0 text-amber" size={18} />
          <span className="text-sm text-amber">
            Upload your resume to start applying — searching still works without it.
          </span>
        </button>
      )}

      <SearchForm onSearch={handleSearch} searching={searching} />

      {error && (
        <div className="mt-4 flex items-center gap-2 rounded-md border border-red-400/30 bg-red-400/5 p-3 text-sm text-red-400">
          <AlertTriangle size={14} /> {error}
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <AnimatePresence>
          {jobs.map((job) => (
            <JobCard
              key={job._id}
              job={job}
              applied={appliedJobIds.has(job._id)}
              applying={applyingId === job._id}
              saved={savedJobIds.has(job._id)}
              onApply={handleApply}
              onSave={handleSave}
            />
          ))}
        </AnimatePresence>
      </div>

      {!searching && jobs.length === 0 && (
        <div className="mt-16 text-center font-mono text-sm text-mute">
          No jobs yet — run a search above to pull live listings.
        </div>
      )}
    </div>
  );
}
