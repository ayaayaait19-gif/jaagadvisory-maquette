import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Captions,
  Download,
  ListVideo,
  Play,
  X,
} from 'lucide-react';
import { PageKey } from '../data/advisoryData';

interface TranscriptCue {
  start: number;
  end: number;
  text: string;
}

interface VideoChapter {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  pageKey: PageKey;
  start: number;
  end: number;
  cues: TranscriptCue[];
}

interface ChaptersManifest {
  duration: number;
  chapters: VideoChapter[];
}

interface ExplainerVideoModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (page: PageKey) => void;
}

function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function ExplainerVideoModal({
  open,
  onClose,
  onNavigate,
}: ExplainerVideoModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [manifest, setManifest] = useState<ChaptersManifest | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState<'chapters' | 'transcript'>('chapters');
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (!open || manifest) return;
    let active = true;
    fetch('/assets/video/chapters.json?v=2')
      .then((res) => {
        if (!res.ok) throw new Error('Impossible de charger les chapitres.');
        return res.json() as Promise<ChaptersManifest>;
      })
      .then((data) => {
        if (active) setManifest(data);
      })
      .catch(() => {
        if (active) setLoadError('Les chapitres ne sont pas disponibles pour le moment.');
      });
    return () => {
      active = false;
    };
  }, [open, manifest]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!open && vid) {
      vid.pause();
      setIsPlaying(false);
    }
  }, [open]);

  const activeChapter = useMemo(() => {
    if (!manifest?.chapters.length) return null;
    return (
      manifest.chapters.find((c) => currentTime >= c.start && currentTime < c.end) ??
      manifest.chapters[manifest.chapters.length - 1]
    );
  }, [manifest, currentTime]);

  const allCues = useMemo(() => {
    if (!manifest) return [];
    return manifest.chapters.flatMap((ch) =>
      ch.cues.map((cue) => ({ ...cue, chapterNum: ch.num, chapterTitle: ch.title })),
    );
  }, [manifest]);

  if (!open) return null;

  const seekTo = (time: number) => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = time;
    setCurrentTime(time);
    vid.play().catch(() => {
      // Ignore autoplay blocks gracefully; user can press play
    });
  };

  const handleGoToPage = (page: PageKey) => {
    onClose();
    onNavigate(page);
  };

  const totalDuration = manifest?.duration ?? 121;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/85 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-6xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-navy text-white border-b border-white/10">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-white p-1 shrink-0 flex items-center justify-center">
              <img
                src="/assets/aistudio/image_01ab3e57.png"
                alt="Logo JAAG Advisory"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <h2
                id="video-modal-title"
                className="font-display font-bold text-base sm:text-lg text-white truncate"
              >
                Maquette &amp; Structure du site — JAAG Advisory
              </h2>
              <p className="text-xs text-gold-light truncate">
                Visite guidée de l’interface, voix off française &amp; sous-titres ·{' '}
                <span className="tabular-nums">{formatTime(totalDuration)}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la vidéo"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-12">
          {/* Left: Video Player & Downloads */}
          <div className="lg:col-span-8 p-4 sm:p-6 bg-surface">
            <div className="relative rounded-2xl overflow-hidden bg-navy-deep aspect-video shadow-md border border-slate-200">
              <video
                ref={videoRef}
                className="w-full h-full object-contain bg-navy-deep"
                src="/assets/video/jaag-presentation.mp4?v=2"
                poster="/assets/video/poster.jpg?v=2"
                controls
                playsInline
                preload="metadata"
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
              >
                <track
                  kind="captions"
                  srcLang="fr"
                  label="Français"
                  src="/assets/video/jaag-presentation.vtt?v=2"
                />
                Votre navigateur ne prend pas en charge la lecture vidéo HTML5.
              </video>

              {!isPlaying && currentTime === 0 && (
                <button
                  type="button"
                  onClick={() => seekTo(0)}
                  aria-label="Lancer la vidéo de présentation"
                  className="absolute inset-0 flex items-center justify-center bg-navy-deep/25 hover:bg-navy-deep/15 transition-colors group"
                >
                  <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gold group-hover:bg-gold-hover text-navy flex items-center justify-center shadow-xl transition-transform group-hover:scale-105">
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-current" />
                  </span>
                </button>
              )}
            </div>

            {/* Active Chapter Summary + Download Actions */}
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-gold-hover tabular-nums">
                  {activeChapter
                    ? `Chapitre ${activeChapter.num} · ${formatTime(currentTime)} / ${formatTime(totalDuration)}`
                    : `${formatTime(currentTime)} / ${formatTime(totalDuration)}`}
                </p>
                <p className="font-display font-bold text-navy text-sm sm:text-base truncate">
                  {activeChapter?.title ?? 'Maquette & Structure JAAG Advisory'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href="/assets/video/jaag-presentation.mp4?v=2"
                  download="JAAG-Advisory-Maquette-Structure.mp4"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-navy hover:bg-navy-light text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  Vidéo MP4
                </a>
                <a
                  href="/assets/video/jaag-presentation.srt?v=2"
                  download="JAAG-Advisory-Maquette-Structure.srt"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-slate-300 bg-white hover:border-gold text-navy text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Captions className="w-3.5 h-3.5 text-gold-hover" />
                  SRT
                </a>
                <a
                  href="/assets/video/jaag-presentation.vtt?v=2"
                  download="JAAG-Advisory-Maquette-Structure.vtt"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-slate-300 bg-white hover:border-gold text-navy text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Captions className="w-3.5 h-3.5 text-gold-hover" />
                  VTT
                </a>
              </div>
            </div>
          </div>

          {/* Right: Chapters & Synced Transcript */}
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-slate-200 flex flex-col bg-white max-h-[340px] lg:max-h-[540px]">
            <div className="flex border-b border-slate-200 shrink-0" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'chapters'}
                onClick={() => setActiveTab('chapters')}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 py-3 text-xs font-bold border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === 'chapters'
                    ? 'border-gold text-navy bg-gold-soft/40'
                    : 'border-transparent text-slate-500 hover:text-navy'
                }`}
              >
                <ListVideo className="w-3.5 h-3.5" />
                Chapitres ({manifest?.chapters.length ?? 8})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'transcript'}
                onClick={() => setActiveTab('transcript')}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 py-3 text-xs font-bold border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === 'transcript'
                    ? 'border-gold text-navy bg-gold-soft/40'
                    : 'border-transparent text-slate-500 hover:text-navy'
                }`}
              >
                <Captions className="w-3.5 h-3.5" />
                Transcription
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
              {loadError && (
                <p className="text-xs text-slate-500 p-3">{loadError}</p>
              )}

              {activeTab === 'chapters' &&
                manifest?.chapters.map((ch) => {
                  const isActive = activeChapter?.id === ch.id;
                  return (
                    <div
                      key={ch.id}
                      className={`rounded-xl p-2.5 border transition-colors ${
                        isActive
                          ? 'bg-navy text-white border-navy'
                          : 'bg-white border-slate-100 hover:border-gold-border hover:bg-surface'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => seekTo(ch.start)}
                        className="w-full text-left flex items-start justify-between gap-2"
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span
                            className={`text-xs font-extrabold tabular-nums px-1.5 py-0.5 rounded shrink-0 ${
                              isActive
                                ? 'bg-gold text-navy'
                                : 'bg-gold-soft text-gold-hover'
                            }`}
                          >
                            {ch.num}
                          </span>
                          <div className="min-w-0">
                            <p
                              className={`font-display font-bold text-xs sm:text-sm truncate ${
                                isActive ? 'text-white' : 'text-navy'
                              }`}
                            >
                              {ch.title}
                            </p>
                            <p
                              className={`text-[11px] truncate ${
                                isActive ? 'text-slate-300' : 'text-slate-500'
                              }`}
                            >
                              {ch.subtitle}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`text-[11px] font-semibold tabular-nums shrink-0 ${
                            isActive ? 'text-gold-light' : 'text-slate-400'
                          }`}
                        >
                          {formatTime(ch.start)}
                        </span>
                      </button>

                      {ch.pageKey !== 'home' && (
                        <div className="mt-2 pt-1.5 border-t border-white/10 flex justify-end">
                          <button
                            type="button"
                            onClick={() => handleGoToPage(ch.pageKey)}
                            className={`inline-flex items-center gap-1 text-[11px] font-semibold transition-colors ${
                              isActive
                                ? 'text-gold-light hover:text-white'
                                : 'text-gold-hover hover:text-navy'
                            }`}
                          >
                            Ouvrir la page
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}

              {activeTab === 'transcript' &&
                allCues.map((cue, idx) => {
                  const isCurrent =
                    currentTime >= cue.start && currentTime < cue.end;
                  return (
                    <button
                      key={`${cue.chapterNum}-${idx}`}
                      type="button"
                      onClick={() => seekTo(cue.start)}
                      className={`w-full text-left rounded-xl p-2.5 border transition-colors ${
                        isCurrent
                          ? 'bg-gold-soft border-gold text-navy'
                          : 'bg-white border-transparent hover:bg-surface text-slate-600'
                      }`}
                    >
                      <span className="text-[10px] font-bold text-gold-hover tabular-nums block mb-0.5">
                        {formatTime(cue.start)} · {cue.chapterTitle}
                      </span>
                      <span className="text-xs leading-relaxed block">
                        {cue.text}
                      </span>
                    </button>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
