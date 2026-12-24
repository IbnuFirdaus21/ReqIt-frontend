import React, { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../../utils/motion';

const DURATION = 900;

// Angka yang menghitung naik dari 0 setiap kali panelnya dibuka.
function CountUp({ value, isActive = true }) {
    const target = Number(value) || 0;
    const [display, setDisplay] = useState(target);

    useEffect(() => {
        if (!isActive || target === 0 || prefersReducedMotion()) {
            setDisplay(target);
            return undefined;
        }
        let frame;
        const start = performance.now();
        const tick = (now) => {
            const progress = Math.min(Math.max((now - start) / DURATION, 0), 1);
            setDisplay(Math.round(target * (1 - Math.pow(1 - progress, 3))));
            if (progress < 1) frame = requestAnimationFrame(tick);
        };
        setDisplay(0);
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [target, isActive]);

    return <>{display}</>;
}

export default CountUp;
