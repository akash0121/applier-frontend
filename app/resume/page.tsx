'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import ResumeUpload from '@/components/ResumeUpload';
import type { Resume } from '@/types/job';
import { ArrowRight } from 'lucide-react';

export default function ResumePage() {
  const [resume, setResume] = useState<Resume | null>(null);
  const [loaded, setLoaded] = useState(false);
  const router = useRouter();

  useEffect(() => {
    api.get('/resume').then(({ data }) => {
      setResume(data.resume);
      setLoaded(true);
    });
  }, []);

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-1 font-mono text-xs uppercase tracking-widest text-signal">Step 1 of 1</div>
      <h1 className="mb-2 font-display text-3xl font-semibold text-white">Upload your resume</h1>
      <p className="mb-8 text-sm text-mute">
        This is the only setup step. Once it's on file, you can search jobs and apply with it —
        no need to re-upload for each application.
      </p>

      {loaded && <ResumeUpload resume={resume} onChange={setResume} />}

      {resume && (
        <button
          onClick={() => router.push('/jobs')}
          className="mt-6 flex items-center gap-2 rounded-md bg-signal px-5 py-2.5 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
        >
          Start searching jobs <ArrowRight size={15} />
        </button>
      )}
    </div>
  );
}
