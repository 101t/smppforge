import { useState } from 'react';
import { Play } from 'lucide-react';
import type { Video } from '../content';

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** Shows our own poster until the visitor presses play: nothing is requested from YouTube before that (see Privacy). */
export function VideoCard({ video, className = '' }: { video: Video; className?: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <article className={`flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink-100 ${className}`}>
      <div className="relative aspect-video bg-ink-950">
        {playing ? (
          <iframe
            ref={el => el?.focus()}
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${video.title}`} className="group absolute inset-0 h-full w-full cursor-pointer">
            <img src={video.poster} alt="" width={1280} height={720} loading="lazy" className="h-full w-full object-cover" />
            <span aria-hidden className="absolute inset-0 flex items-center justify-center bg-ink-950/20 transition-colors group-hover:bg-ink-950/5">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 sm:h-16 sm:w-16 text-white shadow-xl shadow-black/40 ring-4 ring-white/20 transition-transform group-hover:scale-105">
                <Play className="ml-0.5 h-5 w-5 fill-current sm:ml-1 sm:h-7 sm:w-7" />
              </span>
            </span>
            <span aria-hidden className="absolute bottom-3 right-3 rounded-md bg-ink-950/85 px-2 py-1 text-xs font-semibold tabular-nums text-white">{clock(video.seconds)}</span>
          </button>
        )}
      </div>
      <div className="p-6 sm:p-8">
        <h3 className="text-xl font-bold text-ink-950">{video.title}</h3>
        <p className="mt-2 leading-relaxed text-ink-600">{video.summary}</p>
        {video.note && <p className="mt-3 text-sm text-ink-500">{video.note}</p>}
        <a href={`https://youtu.be/${video.id}`} target="_blank" rel="noopener" className="mt-4 inline-block text-sm font-semibold text-brand-600 hover:text-brand-700">
          Watch on YouTube<span className="sr-only">: {video.title} (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}
