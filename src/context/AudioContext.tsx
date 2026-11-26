import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { buildRecitationUrl, type Reciter } from '@/src/data/reciters';
import { usePro } from '@/src/context/ProContext';

export interface ActiveTrack {
  reciter: Reciter;
  surahNumber: string;
  surahName: string;
  surahArabic?: string;
}

interface AudioContextValue {
  activeTrack: ActiveTrack | null;
  isPlaying: boolean;
  isLoading: boolean;
  isMuted: boolean;
  currentTime: number;
  duration: number;
  error: string | null;
  playTrack: (track: ActiveTrack) => void;
  togglePlayPause: () => void;
  toggleMute: () => void;
  seekTo: (seconds: number, triggerEl?: HTMLElement | null) => void;
  closePlayer: () => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const { pro, openUpgradeModal } = usePro();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const requestIdRef = useRef(0);

  const [activeTrack, setActiveTrack] = useState<ActiveTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const ensureAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio();
      audio.preload = 'none';
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  useEffect(() => {
    const audio = ensureAudio();

    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime || 0);
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };

    const onLoadedMetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };

    const onPlaying = () => {
      setIsLoading(false);
      setIsPlaying(true);
      setError(null);
    };

    const onPause = () => {
      setIsPlaying(false);
    };

    const onWaiting = () => {
      setIsLoading(true);
    };

    const onCanPlay = () => {
      setIsLoading(false);
    };

    const onEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    const onError = () => {
      if (!audio.getAttribute('src')) return;
      setIsLoading(false);
      setIsPlaying(false);
      setError('This preview could not load. Please try again or listen in the app.');
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.pause();
      audio.removeAttribute('src');
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
    };
  }, [ensureAudio]);

  const startPlayback = useCallback(
    (track: ActiveTrack) => {
      const audio = ensureAudio();
      const reqId = ++requestIdRef.current;

      setActiveTrack(track);
      setError(null);
      setIsLoading(true);
      setIsPlaying(false);
      setCurrentTime(0);
      setDuration(0);

      audio.pause();
      audio.src = buildRecitationUrl(track.reciter.folder, track.surahNumber);
      audio.muted = isMuted;
      audio.load();

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((err: unknown) => {
          if (requestIdRef.current !== reqId) return;
          // Ignore AbortError caused by rapid track switching
          if (err instanceof DOMException && err.name === 'AbortError') return;
          setIsLoading(false);
          setIsPlaying(false);
          setError('This preview could not load. Please try again or listen in the app.');
        });
      }
    },
    [ensureAudio, isMuted],
  );

  const playTrack = useCallback(
    (track: ActiveTrack) => {
      const isSameTrack =
        activeTrack?.reciter.id === track.reciter.id &&
        activeTrack?.surahNumber === track.surahNumber;

      if (isSameTrack && !error) {
        const audio = ensureAudio();
        if (audio.paused) {
          setIsLoading(true);
          audio
            .play()
            .catch(() => {
              setIsLoading(false);
              setError('This preview could not load. Please try again or listen in the app.');
            });
        } else {
          audio.pause();
        }
        return;
      }

      startPlayback(track);
    },
    [activeTrack, ensureAudio, error, startPlayback],
  );

  const togglePlayPause = useCallback(() => {
    if (!activeTrack) return;
    if (error) {
      startPlayback(activeTrack);
      return;
    }
    const audio = ensureAudio();
    if (audio.paused) {
      setIsLoading(true);
      audio
        .play()
        .catch(() => {
          setIsLoading(false);
          setError('This preview could not load. Please try again or listen in the app.');
        });
    } else {
      audio.pause();
    }
  }, [activeTrack, ensureAudio, error, startPlayback]);

  const toggleMute = useCallback(() => {
    const audio = ensureAudio();
    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  }, [ensureAudio]);

  const seekTo = useCallback(
    (seconds: number, triggerEl?: HTMLElement | null) => {
      if (!pro) {
        openUpgradeModal(triggerEl);
        return;
      }
      const audio = ensureAudio();
      if (!Number.isFinite(duration) || duration <= 0) return;
      const clamped = Math.max(0, Math.min(seconds, duration));
      audio.currentTime = clamped;
      setCurrentTime(clamped);
    },
    [duration, ensureAudio, openUpgradeModal, pro],
  );

  const closePlayer = useCallback(() => {
    ++requestIdRef.current;
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    setActiveTrack(null);
    setIsPlaying(false);
    setIsLoading(false);
    setCurrentTime(0);
    setDuration(0);
    setError(null);
  }, []);

  return (
    <AudioContext.Provider
      value={{
        activeTrack,
        isPlaying,
        isLoading,
        isMuted,
        currentTime,
        duration,
        error,
        playTrack,
        togglePlayPause,
        toggleMute,
        seekTo,
        closePlayer,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioContext);
  if (!ctx) {
    throw new Error('useAudio must be used inside an AudioProvider');
  }
  return ctx;
}
