import React from 'react';

function HeroSection() {
    return (
        <header className="hero" id="hero">
            <div className="hero-content">
                <span className="hero-tag">SELAMAT DATANG</span>
                <h1>
                    <span className="hero-line"><span>Mulai Langkah Sehat</span></span>
                    <span className="hero-line"><span>Bersama Program</span></span>
                    <span className="hero-line"><span>Makan Bergizi Gratis</span></span>
                </h1>
                <p className="hero-desc">
                    Penasaran besok makan apa? Di ReqIt, ayo intip menu harian secara transparan dan ayo ikut nentuin menu favorit. Karena suara kita bersama adalah bumbu utama untuk hidangan yang lebih baik!
                </p>
                <a href="#menu-section" className="btn-hero">Lihat Menu Hari Ini</a>
            </div>
        </header>
    );
}

export default HeroSection;
