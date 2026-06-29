'use client';

import { useCallback, useRef, useState } from 'react';
import { UploadCloud, FileText, CheckCircle2, Trash2 } from 'lucide-react';
import { api, getErrorMessage } from '@/lib/api';
import type { Resume } from '@/types/job';

export default function ResumeUpload({
  resume,
  onChange,
}: {
  resume: Resume | null;
  onChange: (resume: Resume | null) => void;
}) {
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const upload = useCallback(
    async (file: File) => {
      if (file.type !== 'application/pdf') {
        setError('Only PDF files are accepted.');
        return;
      }
      setError('');
      setBusy(true);
      try {
        const formData = new FormData();
        formData.append('resume', file);
        const { data } = await api.post('/resume', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        onChange(data.resume);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setBusy(false);
      }
    },
    [onChange]
  );

  async function remove() {
    setBusy(true);
    try {
      await api.delete('/resume');
      onChange(null);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  if (resume) {
    return (
      <div className="flex items-center justify-between rounded-card border border-signal/30 bg-signal/5 p-5">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="text-signal" size={22} />
          <div>
            <p className="text-sm font-medium text-white">{resume.originalName}</p>
            <p className="font-mono text-xs text-mute">
              {(resume.sizeBytes / 1024).toFixed(0)} KB · uploaded{' '}
              {new Date(resume.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={resume.fileUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-line px-3 py-1.5 text-xs text-mute hover:text-white"
          >
            View
          </a>
          <button
            onClick={remove}
            disabled={busy}
            className="flex items-center gap-1 rounded-md border border-line px-3 py-1.5 text-xs text-mute hover:border-red-400/40 hover:text-red-400"
          >
            <Trash2 size={13} /> Replace
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const file = e.dataTransfer.files?.[0];
          if (file) upload(file);
        }}
        onClick={() => inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-card border-2 border-dashed p-12 text-center transition-colors ${
          dragging ? 'border-signal bg-signal/5' : 'border-line hover:border-mute'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) upload(file);
          }}
        />
        {busy ? (
          <p className="font-mono text-sm text-signal">Uploading…</p>
        ) : (
          <>
            <UploadCloud className="mb-3 text-mute" size={32} />
            <p className="text-sm font-medium text-white">Drop your resume here, or click to browse</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-mute">
              <FileText size={12} /> PDF only · up to 5MB
            </p>
          </>
        )}
      </div>
      {error && <p className="mt-3 text-xs text-red-400">{error}</p>}
    </div>
  );
}
