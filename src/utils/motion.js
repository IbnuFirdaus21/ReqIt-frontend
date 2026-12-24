const QUERY = '(prefers-reduced-motion: reduce)';

// Mengikuti setelan "kurangi animasi" di perangkat pengguna.
export const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    Boolean(window.matchMedia(QUERY)?.matches);
