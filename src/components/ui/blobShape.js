import { useEffect, useRef } from 'react';

/**
 * Smooth closed blob path in a 0..1 box (for clipPathUnits="objectBoundingBox")
 * or any size via `scale`. `t` is time in seconds; `seed` varies the shape.
 */
export function blobPath(t, { points = 8, seed = 0, amp = 0.08, base = 0.42, scale = 1, cx = 0.5, cy = 0.5 } = {}) {
    const pts = [];
    for (let i = 0; i < points; i++) {
        const a = (i / points) * Math.PI * 2;
        const r = base
            + Math.sin(t * 0.7 + i * 1.7 + seed) * amp * 0.6
            + Math.sin(t * 0.45 + i * 2.9 + seed * 2) * amp * 0.4;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    // Catmull-Rom → cubic Bézier
    const n = pts.length;
    const f = (v) => (v * scale).toFixed(4);
    let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
    for (let i = 0; i < n; i++) {
        const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
        const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
        const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
        d += ` C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`;
    }
    return `${d} Z`;
}

/** Hook: writes a morphing blob path into the given <path> ref every frame. */
export function useBlob(ref, opts) {
    const optsRef = useRef(opts);
    useEffect(() => { optsRef.current = opts; });
    useEffect(() => {
        let raf;
        const t0 = performance.now();
        const loop = (now) => {
            if (ref.current) ref.current.setAttribute('d', blobPath((now - t0) / 1000, optsRef.current));
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(raf);
    }, [ref]);
}

