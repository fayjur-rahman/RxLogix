import { useEffect, useRef, useState } from 'react';
import { Captions, FileText, Pause, Play, X } from 'lucide-react';
import { BRAND_FILM_TRANSCRIPT } from '../data/catalog';

const TOTAL_SECONDS = 80;

export function FilmDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [playing, setPlaying] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [showTranscript, setShowTranscript] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      setPlaying(false);
      setSeconds(0);
      setLoadFailed(false);
      return;
    }
    window.requestAnimationFrame(() => closeRef.current?.focus());
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !playing || loadFailed) return;
    const id = window.setInterval(() => {
      setSeconds((prev) => {
        if (prev + 1 >= TOTAL_SECONDS) {
          setPlaying(false);
          return TOTAL_SECONDS;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [open, playing, loadFailed]);

  if (!open) return null;

  const activeCaptionIndex =
    seconds < 18 ? 0 : seconds < 42 ? 1 : seconds < 65 ? 2 : 3;
  const activeCaption = BRAND_FILM_TRANSCRIPT[activeCaptionIndex];

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="film-dialog-title"
        data-req-id="HOM-02"
        className="w-full max-w-3xl rounded-xl border border-rx-line bg-white shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between border-b border-rx-line px-5 py-4">
          <div>
            <h2 id="film-dialog-title" className="font-display text-lg font-bold text-rx-ink">
              RxLogix Brand Film (Placeholder storyboard)
            </h2>
            <p className="text-xs text-rx-muted">Pending client approval · No autoplay audio</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            aria-label="Close brand film dialog"
            onClick={onClose}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md text-rx-muted hover:bg-rx-surface hover:text-rx-ink cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Visual storyboard frame */}
        <div className="relative bg-rx-ink text-white aspect-video flex flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between text-xs text-gray-300 font-mono tabular-nums">
            <span>{loadFailed ? 'Media unavailable (fallback)' : 'Storyboard preview'}</span>
            <span>{formatTime(seconds)} / {formatTime(TOTAL_SECONDS)}</span>
          </div>

          <div className="my-auto text-center max-w-xl mx-auto">
            {loadFailed ? (
              <>
                <p className="text-xs font-semibold text-orange-300 mb-2">Playback unavailable</p>
                <p className="font-display text-xl sm:text-2xl font-bold leading-tight text-white">
                  Film media could not load. The full transcript remains available below.
                </p>
              </>
            ) : (
              <>
                <p className="text-xs font-semibold text-orange-300 mb-2">
                  {activeCaptionIndex === 0 && 'Opening frame'}
                  {activeCaptionIndex === 1 && 'Unified platform'}
                  {activeCaptionIndex === 2 && 'Three core tasks'}
                  {activeCaptionIndex === 3 && 'Human-reviewed AI'}
                </p>
                <p className="font-display text-2xl sm:text-3xl font-bold leading-tight text-white">
                  {activeCaptionIndex === 0 && 'Every medicine carries a promise of patient care.'}
                  {activeCaptionIndex === 1 && '3 Core Products · 14 Connected Modules · 8 Domains · 1 AI Layer'}
                  {activeCaptionIndex === 2 && 'Manage cases. Prepare reports. Detect signals.'}
                  {activeCaptionIndex === 3 && 'PVOne.AI suggests. Qualified reviewers decide.'}
                </p>
              </>
            )}
          </div>

          <div className="space-y-3">
            {captionsOn && !loadFailed && (
              <div className="mx-auto max-w-2xl rounded-md bg-black/75 px-4 py-2 text-center text-sm text-white">
                {activeCaption.text}
              </div>
            )}
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-700" aria-hidden="true">
              <div
                className="h-full bg-rx-orange-vivid transition-all duration-300"
                style={{ width: `${(seconds / TOTAL_SECONDS) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rx-line px-5 py-3 bg-rx-surface">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={loadFailed}
              onClick={() => setPlaying((prev) => !prev)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-rx-orange px-4 text-sm font-semibold text-white hover:bg-rx-orange-hover disabled:opacity-50 cursor-pointer"
            >
              {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
              <span>{playing ? 'Pause' : seconds > 0 && seconds < TOTAL_SECONDS ? 'Resume' : 'Play film'}</span>
            </button>
            <button
              type="button"
              aria-pressed={captionsOn}
              onClick={() => setCaptionsOn((prev) => !prev)}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md border px-3 text-sm font-semibold cursor-pointer ${
                captionsOn
                  ? 'border-rx-orange text-rx-orange bg-rx-orange-soft'
                  : 'border-rx-line text-rx-ink bg-white hover:bg-rx-surface'
              }`}
            >
              <Captions className="h-4 w-4" aria-hidden="true" />
              <span>Captions {captionsOn ? 'on' : 'off'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setLoadFailed((prev) => {
                  const next = !prev;
                  if (next) setShowTranscript(true);
                  return next;
                });
              }}
              className="inline-flex min-h-[40px] items-center rounded-md border border-rx-line bg-white px-3 text-xs font-semibold text-rx-body hover:bg-rx-surface cursor-pointer"
            >
              {loadFailed ? 'Restore preview' : 'Test fallback'}
            </button>
          </div>
          <button
            type="button"
            aria-expanded={showTranscript || loadFailed}
            onClick={() => setShowTranscript((prev) => !prev)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-rx-line bg-white px-3 text-sm font-semibold text-rx-ink hover:bg-rx-surface cursor-pointer"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>{showTranscript || loadFailed ? 'Hide transcript' : 'Read transcript'}</span>
          </button>
        </div>

        {/* Transcript always available on demand and on failed load */}
        {(showTranscript || loadFailed) && (
          <div className="px-5 py-5 space-y-3 bg-white">
            <h3 className="font-display text-sm font-bold text-rx-ink">Film transcript</h3>
            <p className="text-xs text-rx-muted">
              Approved film media will replace this storyboard. Transcript remains available if media fails to load.
            </p>
            <ol className="space-y-2.5 text-sm text-rx-body">
              {BRAND_FILM_TRANSCRIPT.map((entry) => (
                <li key={entry.time} className="grid grid-cols-[3.5rem_1fr] gap-3 border-t border-rx-line pt-2.5">
                  <span className="font-mono text-xs text-rx-muted tabular-nums">{entry.time}</span>
                  <span>{entry.text}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
