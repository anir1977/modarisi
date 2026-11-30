"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { TouchEvent, WheelEvent } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import type * as THREE from "three";
import { SUBJECTS } from "./hero-3d-themes";

const Hero3DWheel = dynamic(() => import("./hero-3d-wheel"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[340px] flex items-center justify-center bg-[#121322] text-white/70 text-sm">
      جارٍ تحميل المشهد ثلاثي الأبعاد…
    </div>
  ),
});

const TURN = Math.PI / 2;

export function Hero3D() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [webglOK, setWebglOK] = useState(true);
  const wheelRef = useRef<THREE.Group | null>(null);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      if (!c.getContext("webgl") && !c.getContext("experimental-webgl")) {
        setWebglOK(false);
      }
    } catch {
      setWebglOK(false);
    }
  }, []);

  const turn = useCallback(
    (step: 1 | -1) => {
      if (isAnimating || !wheelRef.current) return;
      setIsAnimating(true);
      const nextIndex = (activeIndex + step + SUBJECTS.length) % SUBJECTS.length;
      gsap.to(wheelRef.current.rotation, {
        z: step === 1 ? `+=${TURN}` : `-=${TURN}`,
        duration: 0.9,
        ease: "power2.inOut",
        onComplete: () => {
          setActiveIndex(nextIndex);
          setIsAnimating(false);
        },
      });
    },
    [activeIndex, isAnimating]
  );

  const goTo = useCallback(
    (index: number) => {
      if (isAnimating || !wheelRef.current || index === activeIndex) return;
      let step = (index - activeIndex + SUBJECTS.length) % SUBJECTS.length;
      if (step > SUBJECTS.length / 2) step -= SUBJECTS.length;
      setIsAnimating(true);
      gsap.to(wheelRef.current.rotation, {
        z: step >= 0 ? `+=${step * TURN}` : `-=${-step * TURN}`,
        duration: 0.9,
        ease: "power2.inOut",
        onComplete: () => {
          setActiveIndex(index);
          setIsAnimating(false);
        },
      });
    },
    [activeIndex, isAnimating]
  );

  const handleNext = useCallback(() => turn(1), [turn]);
  const handlePrev = useCallback(() => turn(-1), [turn]);

  const theme = SUBJECTS[activeIndex];

  const onWheel = (e: WheelEvent) => {
    if (isAnimating) return;
    if (e.deltaY > 0) handleNext();
    else if (e.deltaY < 0) handlePrev();
  };

  const onTouchStart = (e: TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) < 40 || isAnimating) return;
    if (dx < 0) handleNext();
    else handlePrev();
  };

  if (!webglOK) {
    return (
      <div
        className="relative w-full h-full min-h-[340px] overflow-hidden rounded-2xl flex flex-col items-center justify-center gap-3 p-6 text-center"
        style={{ background: `linear-gradient(160deg, ${theme.mainBg}, #121322)` }}
      >
        <div className="text-4xl font-bold text-white">{theme.label}</div>
        <div className="text-white/80">{theme.tagline}</div>
      </div>
    );
  }

  return (
    <div
      dir="rtl"
      onWheel={onWheel}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative w-full h-full min-h-[340px] overflow-hidden rounded-2xl select-none"
      style={{
        background: `radial-gradient(130% 130% at 50% 0%, ${theme.glow}66 0%, ${theme.mainBg} 72%)`,
      }}
    >
      <div className="absolute inset-0">
        <Hero3DWheel wheelRef={wheelRef} />
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
        <div>
          <div className="text-white font-bold text-xl leading-tight drop-shadow">
            {theme.label}
          </div>
          <div className="text-white/85 text-sm drop-shadow">{theme.tagline}</div>
          <div className="flex gap-1.5 mt-2">
            {SUBJECTS.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={s.label}
                onClick={() => goTo(i)}
                className="h-2 rounded-full transition-all"
                style={{
                  width: i === activeIndex ? 22 : 8,
                  background:
                    i === activeIndex ? theme.accent : "rgba(255,255,255,0.45)",
                }}
              />
            ))}
          </div>
        </div>
        <div className="flex gap-2 shrink-0">
          <button
            type="button"
            aria-label="السابق"
            onClick={handlePrev}
            disabled={isAnimating}
            className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white text-xl font-bold backdrop-blur disabled:opacity-40"
          >
            ›
          </button>
          <button
            type="button"
            aria-label="التالي"
            onClick={handleNext}
            disabled={isAnimating}
            className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white text-xl font-bold backdrop-blur disabled:opacity-40"
          >
            ‹
          </button>
        </div>
      </div>
    </div>
  );
}
