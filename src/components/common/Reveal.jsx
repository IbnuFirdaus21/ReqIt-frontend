import React, { useEffect, useRef, useState } from 'react';

// Menampilkan isinya dengan animasi saat pertama kali masuk layar.
// variant: 'up' | 'left' | 'scale', delay dalam milidetik.
function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className = '', style, children, ...rest }) {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (typeof IntersectionObserver === 'undefined') {
            setIsVisible(true);
            return undefined;
        }
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.disconnect();
            }
        }, { threshold: 0.15 });
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <Tag
            ref={ref}
            className={`reveal reveal-${variant} ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
            style={{ ...style, '--reveal-delay': `${delay}ms` }}
            {...rest}
        >
            {children}
        </Tag>
    );
}

export default Reveal;
