'use client';

import { useEffect, useState } from 'react';
import { ExternalLink, Clock } from 'lucide-react';
import { api, getErrorMessage } from '@/lib/api';
import type { Application } from '@/types/job';

const STATUSES: Application['status'][] = [
  'Applied',
  'Manual Apply Required',
  'Interview',
  'Rejected',
  'Offer',
  'Accepted',
  'Withdrawn',
];

const STATUS_STYLES: Record<string, string> = {
  Applied: 'bg-signal/10 text-signal border-signal/30',
  'Manual Apply Required': 'bg-amber/10 text-amber border-amber/30',
  Interview: 'bg-blue-400/10 text-blue-300 border-blue-400/30',
  Rejected: 'bg-red-400/10 text-red-300 border-red-400/30',
  Offer: 'bg-purple-400/10 text-purple-300 border-purple-400/30',
  Accepted: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/30',
  Withdrawn: 'bg-white/5 text-mute border-line',
};

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    refresh();
  }, []);

  function refresh() {
    api
      .get('/applications')
      .then(({ data }) => setApplications(data.applications))
      .catch((err) => setError(getErrorMessage(err)));
  }

  async function updateStatus(id: string, status: Application['status']) {
    try {
      await api.put(`/applications/${id}`, { status });
      refresh();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  const counts = STATUSES.reduce<Record<string, number>>((acc, s) => {
    acc[s] = applications.filter((a) => a.status === s).length;
    return acc;
  }, {});

  return (
    <div>
      <h1 className="mb-1 font-display text-2xl font-semibold text-white">Application tracker</h1>
      <p className="mb-6 text-sm text-mute">Every job you've applied to or saved an external link for.</p>

      <div className="mb-6 grid grid-cols-3 gap-3 sm:grid-cols-6">
        {STATUSES.map((s) => (
          <div key={s} className="rounded-card border border-line bg-panel/70 p-3 text-center">
            <div className="font-display text-xl font-semibold text-white">{counts[s] || 0}</div>
            <div className="mt-0.5 text-[11px] leading-tight text-mute">{s}</div>
          </div>
        ))}
      </div>

      {error && <p className="mb-4 text-sm text-red-400">{error}</p>}

      <div className="space-y-3">
        {applications.map((a) => (
          <div key={a._id} className="rounded-card border border-line bg-panel/70 p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-semibold text-white">{a.job.job_title}</h3>
                <p className="text-sm text-mute">{a.job.company_name} · {a.job.location}</p>
                <p className="mt-1 flex items-center gap-1 font-mono text-xs text-mute">
                  <Clock size={11} /> applied {new Date(a.appliedAt).toLocaleDateString()}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={a.status}
                  onChange={(e) => updateStatus(a._id, e.target.value as Application['status'])}
                  className={`rounded-full border px-3 py-1 text-xs font-medium outline-none ${STATUS_STYLES[a.status]}`}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s} className="bg-ink text-white">
                      {s}
                    </option>
                  ))}
                </select>
                {a.applyUrl && (
                  <a
                    href={a.applyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 rounded-md border border-line px-3 py-1 text-xs text-mute hover:text-white"
                  >
                    Open <ExternalLink size={11} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}

        {applications.length === 0 && (
          <div className="mt-16 text-center font-mono text-sm text-mute">
            No applications tracked yet — apply to a job from the search page.
          </div>
        )}
      </div>
    </div>
  );
}
