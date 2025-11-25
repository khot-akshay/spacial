"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type WindowWithAudio = Window &
  typeof globalThis & { webkitAudioContext?: typeof AudioContext };

type Chord = { notes: number[]; durationMs: number };

const chordProgression: Chord[] = [
  { notes: [261.63, 329.63, 392], durationMs: 4200 }, // C major
  { notes: [220, 329.63, 440], durationMs: 4200 }, // A minor
  { notes: [246.94, 329.63, 392], durationMs: 4200 }, // F major add9
  { notes: [196, 293.66, 392], durationMs: 4200 }, // G major gentle lift
];

const INTERACTION_EVENTS = ["pointerdown", "keydown", "touchstart"];

export function AutoPlaySong() {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const loopTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeNodesRef = useRef<OscillatorNode[]>([]);
  const [isBlocked, setIsBlocked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(false);

  const clearLoop = useCallback(() => {
    if (loopTimeoutRef.current) {
      clearTimeout(loopTimeoutRef.current);
      loopTimeoutRef.current = null;
    }
  }, []);

  const playChord = useCallback((ctx: AudioContext, chord: Chord) => {
    const now = ctx.currentTime;
    const sustainSeconds = chord.durationMs / 1000;

    chord.notes.forEach((frequency, index) => {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();

      oscillator.type = index === 0 ? "sine" : "triangle";
      oscillator.frequency.value = frequency;

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.4);
      gain.gain.linearRampToValueAtTime(0.15, now + sustainSeconds - 0.8);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + sustainSeconds);

      oscillator.connect(gain).connect(ctx.destination);
      oscillator.start(now);
      oscillator.stop(now + sustainSeconds + 0.1);

      activeNodesRef.current.push(oscillator);
      oscillator.onended = () => {
        const idx = activeNodesRef.current.indexOf(oscillator);
        if (idx >= 0) {
          activeNodesRef.current.splice(idx, 1);
        }
        gain.disconnect();
      };
    });
  }, []);

  const scheduleProgression = useCallback(
    (index = 0) => {
      const ctx = audioCtxRef.current;
      if (!ctx) return;

      const chord = chordProgression[index];
      playChord(ctx, chord);

      loopTimeoutRef.current = setTimeout(() => {
        scheduleProgression((index + 1) % chordProgression.length);
      }, chord.durationMs);
    },
    [playChord]
  );

  const tryPlay = useCallback(async () => {
    if (typeof window === "undefined") return;

    if (!audioCtxRef.current) {
      const win = window as WindowWithAudio;
      const AudioContextClass = win.AudioContext || win.webkitAudioContext;
      if (!AudioContextClass) {
        setIsBlocked(true);
        return;
      }
      audioCtxRef.current = new AudioContextClass();
    }

    try {
      await audioCtxRef.current.resume();
      setIsBlocked(false);
      setIsPlaying(true);
      setShowControls(true);
      clearLoop();
      scheduleProgression();
    } catch {
      setIsBlocked(true);
      setIsPlaying(false);
      clearLoop();
    }
  }, [clearLoop, scheduleProgression]);

  useEffect(() => {
    tryPlay();

    return () => {
      clearLoop();
      activeNodesRef.current.forEach((node) => {
        try {
          node.stop();
        } catch {
          // ignore
        }
      });
      activeNodesRef.current = [];
      audioCtxRef.current?.close();
      audioCtxRef.current = null;
    };
  }, [clearLoop, tryPlay]);

  const stopPlayback = useCallback(async () => {
    clearLoop();
    activeNodesRef.current.forEach((node) => {
      try {
        node.stop();
      } catch {
        // ignore
      }
    });
    activeNodesRef.current = [];
    if (audioCtxRef.current && audioCtxRef.current.state !== "suspended") {
      await audioCtxRef.current.suspend().catch(() => undefined);
    }
    setIsPlaying(false);
    setShowControls(true);
  }, [clearLoop]);

  useEffect(() => {
    if (!isBlocked) {
      return;
    }

    const handleInteraction = () => {
      tryPlay();
    };

    INTERACTION_EVENTS.forEach((event) =>
      window.addEventListener(event, handleInteraction)
    );

    return () => {
      INTERACTION_EVENTS.forEach((event) =>
        window.removeEventListener(event, handleInteraction)
      );
    };
  }, [isBlocked, tryPlay]);

  if (isBlocked) {
    return (
      <div className="pointer-events-none fixed bottom-4 right-4 z-[9999] flex max-w-xs flex-col gap-2 rounded-xl bg-white/80 p-4 text-sm text-pink-700 shadow-lg backdrop-blur">
        <p className="pointer-events-auto font-medium">
          A gentle anniversary melody should start on its own. If you can’t hear
          it yet, tap anywhere or use the button to begin the romantic loop.
        </p>
        <button
          onClick={() => tryPlay()}
          className="pointer-events-auto rounded-full bg-pink-500 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-pink-600"
        >
          Start Romantic Melody {isPlaying ? "✅" : ""}
        </button>
      </div>
    );
  }

  if (!showControls) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[9999] flex max-w-xs flex-col gap-2 rounded-xl bg-white/80 p-4 text-sm text-pink-700 shadow-lg backdrop-blur">
      <p className="pointer-events-auto font-medium">
        {isPlaying
          ? "The romantic melody is playing softly. Pause anytime for quiet moments."
          : "The melody is paused. Tap play whenever you want the music back."}
      </p>
      <div className="pointer-events-auto flex gap-2">
        <button
          onClick={() => (isPlaying ? stopPlayback() : tryPlay())}
          className="flex-1 rounded-full bg-pink-500 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-pink-600"
        >
          {isPlaying ? "Pause Melody" : "Play Melody"}
        </button>
        {isPlaying && (
          <button
            onClick={() => stopPlayback()}
            className="rounded-full border border-pink-200 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-pink-500 transition hover:bg-pink-50"
          >
            Off
          </button>
        )}
      </div>
    </div>
  );
}


