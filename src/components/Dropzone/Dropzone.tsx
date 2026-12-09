import { useId, useRef, useState, type DragEvent } from 'react';
import { Icon } from '../../utils/icons';
import { Spinner } from '../Spinner/Spinner';
import './Dropzone.css';

/** Mirrors Figma Shared "Drag & Drop" (Version 1.0 large with illustration, 2.0 compact × Active, Loading, File corrupted, Image Preview). Native file input behind a real button, so keyboard and screen reader users can upload too. */
export interface DropzoneProps {
  onFiles: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  size?: 'large' | 'compact';
  loading?: boolean;
  /** Figma: File corrupted. Message shown in the error state. */
  error?: string;
  /** Figma: Image Preview. */
  previewSrc?: string;
  hint?: string;
}

function Folder({ error }: { error?: boolean }) {
  return (
    <svg className={`eff-dropzone__art ${error ? 'eff-dropzone__art--error' : ''}`} width="52" height="40" viewBox="0 0 52 40" aria-hidden="true">
      <path d="M4 0h16l5 5h23a4 4 0 014 4v27a4 4 0 01-4 4H4a4 4 0 01-4-4V4a4 4 0 014-4z" fill="currentColor" opacity=".7" />
      <path d="M0 11a4 4 0 014-4h44a4 4 0 014 4v25a4 4 0 01-4 4H4a4 4 0 01-4-4z" fill="currentColor" />
      {error ? <path d="M22 19l8 8m0-8l-8 8" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" /> : <path d="M26 30V18m-5 5l5-5 5 5" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}

export function Dropzone({ onFiles, accept, multiple, size = 'large', loading, error, previewSrc, hint }: DropzoneProps) {
  const [active, setActive] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const onDrop = (e: DragEvent) => { e.preventDefault(); setActive(false); const f = Array.from(e.dataTransfer.files); if (f.length) onFiles(f); };
  const state = loading ? 'loading' : error ? 'error' : previewSrc ? 'preview' : active ? 'active' : 'idle';
  return (
    <div className={`eff-dropzone eff-dropzone--${size} eff-dropzone--${state}`} onDragOver={(e) => { e.preventDefault(); setActive(true); }} onDragLeave={() => setActive(false)} onDrop={onDrop}
      aria-busy={loading || undefined}>
      <input ref={input} id={id} type="file" aria-label="Upload file" className="eff-visually-hidden" tabIndex={-1} accept={accept} multiple={multiple} onChange={(e) => onFiles(Array.from(e.target.files ?? []))} />
      {state === 'loading' && <Spinner label="Uploading" />}
      {state === 'preview' && <img src={previewSrc} alt="Uploaded preview" className="eff-dropzone__preview" />}
      {(state === 'idle' || state === 'active' || state === 'error') && (
        size === 'large' ? (
          <>
            <Folder error={state === 'error'} />
            <p className="eff-dropzone__text" role={state === 'error' ? 'alert' : undefined}>
              {state === 'error' ? error : <>Drag &amp; Drop your files here or</>}
              <br />
              <button type="button" className="eff-dropzone__link" onClick={() => input.current?.click()}>{state === 'error' ? 'Upload from your computer' : 'upload from your computer'}</button>
            </p>
            {hint && state !== 'error' && <p className="eff-dropzone__hint">{hint}</p>}
          </>
        ) : (
          <p className="eff-dropzone__text" role={state === 'error' ? 'alert' : undefined}>
            <Icon name="download" size={16} className="eff-dropzone__icon" />
            {state === 'error' ? <>{error} </> : 'Drag & Drop or '}
            <button type="button" className="eff-dropzone__link" onClick={() => input.current?.click()}>Upload</button>
          </p>
        )
      )}
    </div>
  );
}
