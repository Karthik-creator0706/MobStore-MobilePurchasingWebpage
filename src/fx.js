import { useCallback, useEffect, useRef, useState } from "react";

// Small interactive effects shared across the site.

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const finePointer = () =>
  typeof window !== "undefined" && window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;

// Pointer-follow effect: sets --mx / --my (0–100%) and --rx / --ry (tilt in degrees) on the
// element, so CSS can draw a spotlight and tilt it. Only on mouse/trackpad, never on touch.
export function usePointerTilt(maxTilt = 6) {
  const frame = useRef(0);

  const onPointerMove = useCallback(
    (e) => {
      if (e.pointerType !== "mouse" || !finePointer()) return;
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
        if (!reducedMotion() && maxTilt) {
          el.style.setProperty("--rx", `${((0.5 - y) * maxTilt).toFixed(2)}deg`);
          el.style.setProperty("--ry", `${((x - 0.5) * maxTilt).toFixed(2)}deg`);
        }
      });
    },
    [maxTilt]
  );

  const onPointerLeave = useCallback((e) => {
    cancelAnimationFrame(frame.current);
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }, []);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return { onPointerMove, onPointerLeave };
}

// Counts from 0 up to `target` once the element scrolls into view.
export function useCountUp(target, duration = 1400) {
  const ref = useRef(null);
  const [value, setValue] = useState(() => (reducedMotion() ? target : 0));

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || typeof IntersectionObserver === "undefined") {
      setValue(target);
      return;
    }
    let raf = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1);
        setValue(Math.round(target * (1 - Math.pow(1 - t, 3))));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);

  return [ref, value];
}

// Time left until local midnight, updated every second: { h, m, s } as 2-digit strings.
export function useMidnightCountdown() {
  const calc = () => {
    const now = new Date();
    const end = new Date(now);
    end.setHours(24, 0, 0, 0);
    const left = Math.max(0, Math.floor((end - now) / 1000));
    const pad = (n) => String(n).padStart(2, "0");
    return { h: pad(Math.floor(left / 3600)), m: pad(Math.floor((left % 3600) / 60)), s: pad(left % 60) };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const timer = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(timer);
  }, []);
  return time;
}

// Orange bar along the top of the window showing how far the page is scrolled.
export function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div className="mbProgress" ref={ref} aria-hidden="true" />;
}
