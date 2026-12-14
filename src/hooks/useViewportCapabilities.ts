import { useEffect, useState } from 'react';

export interface ViewportCapabilities {
  isDesktop: boolean;
  prefersReducedMotion: boolean;
  supportsWebGL: boolean;
  enable3D: boolean;
}

const DESKTOP_QUERY = '(min-width: 768px)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function getMediaMatch(query: string): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia(query).matches;
}

function detectWebGL(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  if (
    typeof window.WebGLRenderingContext === 'undefined' &&
    typeof window.WebGL2RenderingContext === 'undefined'
  ) {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    if (typeof canvas.getContext !== 'function') {
      return false;
    }
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useViewportCapabilities(): ViewportCapabilities {
  const [isDesktop, setIsDesktop] = useState<boolean>(() => getMediaMatch(DESKTOP_QUERY));
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    getMediaMatch(REDUCED_MOTION_QUERY),
  );
  const [supportsWebGL] = useState<boolean>(() => detectWebGL());

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const desktopMql = window.matchMedia(DESKTOP_QUERY);
    const motionMql = window.matchMedia(REDUCED_MOTION_QUERY);

    const handleDesktopChange = (event: MediaQueryListEvent) => {
      setIsDesktop(event.matches);
    };
    const handleMotionChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    setIsDesktop(desktopMql.matches);
    setPrefersReducedMotion(motionMql.matches);

    if (typeof desktopMql.addEventListener === 'function') {
      desktopMql.addEventListener('change', handleDesktopChange);
      motionMql.addEventListener('change', handleMotionChange);
      return () => {
        desktopMql.removeEventListener('change', handleDesktopChange);
        motionMql.removeEventListener('change', handleMotionChange);
      };
    }

    desktopMql.addListener(handleDesktopChange);
    motionMql.addListener(handleMotionChange);
    return () => {
      desktopMql.removeListener(handleDesktopChange);
      motionMql.removeListener(handleMotionChange);
    };
  }, []);

  return {
    isDesktop,
    prefersReducedMotion,
    supportsWebGL,
    enable3D: isDesktop && !prefersReducedMotion,
  };
}
