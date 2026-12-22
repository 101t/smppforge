import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import type { Video } from '../content';

export const duration = (video: Video) => `${Math.floor(video.seconds / 60)}:${String(video.seconds % 60).padStart(2, '0')}`;

function YouTubeLink({ video }: { video: Video }) {
  return (
    <a href={`https://youtu.be/${video.id}`} target="_blank" rel="noopener"
      className="inline-flex shrink-0 items-center gap-1 text-sm font-medium hover:underline">
      YouTube<ArrowUpRight className="size-4" aria-hidden />
      <span className="sr-only">Watch {video.title} in a new tab</span>
    </a>
  );
}

// Keep the iframe out of the DOM until play, and remove it on every dismissal to stop audio.
export function VideoButton({ video, children, className }: { video: Video; children: ReactNode; className: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [status, setStatus] = useState<'closed' | 'loading' | 'ready'>('closed');

  // YouTube handles keys inside its frame. Return keyboard control to the dialog on fullscreen exit.
  useEffect(() => {
    const viewer = dialog.current!;
    const restoreFocus = () => {
      if (viewer.open && !document.fullscreenElement) closeButton.current?.focus();
    };
    viewer.addEventListener('fullscreenchange', restoreFocus);
    return () => viewer.removeEventListener('fullscreenchange', restoreFocus);
  }, []);

  return (
    <>
      <button type="button" aria-haspopup="dialog" aria-label={`Play ${video.title} (${duration(video)})`}
        className={`group cursor-pointer ${className}`}
        onClick={() => {
          dialog.current?.showModal();
          closeButton.current?.focus();
          setStatus('loading');
        }}>
        {children}
      </button>
      <dialog ref={dialog} aria-label={video.title} className="video-dialog m-auto bg-ink-950 text-white shadow-2xl sm:rounded-xl"
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        onClose={() => setStatus('closed')}>
        <div className="flex h-14 items-center gap-2 px-2 sm:gap-6 sm:pl-5">
          <span className="mr-auto font-display text-sm leading-tight font-semibold sm:text-lg">{video.title}</span>
          <YouTubeLink video={video} />
          <button ref={closeButton} type="button" onClick={() => dialog.current?.close()} aria-label="Close video"
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 hover:bg-white/20">
            <X aria-hidden className="size-5" />
          </button>
        </div>
        {status !== 'closed' && (
          <div className="relative grid aspect-video w-full place-items-center bg-black">
            {status === 'loading' && <span className="text-sm text-ink-200" role="status">Loading video…</span>}
            <iframe
              className="absolute inset-0 size-full"
              src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`}
              title={video.title}
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              onLoad={() => setStatus(current => current === 'closed' ? current : 'ready')}
            />
          </div>
        )}
      </dialog>
    </>
  );
}

export function VideoCard({ video }: { video: Video }) {
  return (
    <article className="flex min-w-0 flex-col">
      <VideoButton video={video} className="relative aspect-video w-full overflow-hidden rounded-2xl bg-ink-950 text-white shadow-lg shadow-ink-900/10">
        <img src={video.poster} alt="" width={1280} height={720} loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <span aria-hidden className="absolute right-3 bottom-3 flex items-center gap-2 rounded-full bg-ink-950/90 py-1.5 pr-3 pl-1.5 text-sm font-semibold tabular-nums ring-1 ring-white/30 backdrop-blur">
          <span className="grid size-8 place-items-center rounded-full bg-white text-brand-600 transition-colors group-hover:bg-cyan-300 group-hover:text-ink-950">
            <Play className="ml-0.5 size-4 fill-current" />
          </span>
          {duration(video)}
        </span>
      </VideoButton>
      <h3 className="mt-5 text-xl font-bold text-ink-950">{video.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-600">{video.summary}</p>
      {video.note && <p className="mt-2 text-xs leading-relaxed text-ink-500">{video.note}</p>}
      <div className="mt-auto pt-3 text-brand-700"><YouTubeLink video={video} /></div>
    </article>
  );
}
