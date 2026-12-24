import React from 'react';
import Reveal from '../common/Reveal';

function Footer({ onOpenHelp, children }) {
    const linkButtonStyle = {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        color: 'inherit',
        fontSize: 'inherit',
        padding: 0
    };

    return (
        <footer className="footer" id="footer">
            <Reveal className="footer-col" delay={0}>
                <h4>ReqIt</h4>
            </Reveal>
            <Reveal className="footer-col" delay={80}>
                <h4>DAPATKAN BANTUAN</h4>
                <button type="button" onClick={onOpenHelp} style={linkButtonStyle}>Panduan</button>
                <button type="button" style={linkButtonStyle}>Hubungi Kami</button>
                <button type="button" style={linkButtonStyle}>08xx-xxx-xxxx</button>
            </Reveal>
            <Reveal className="footer-col" delay={160}>
                <h4>SERVICES</h4>
                <a href="#menu-section">Menu</a>
                <a href="#request">Request Menu</a>
                <a href="#feedback">Saran</a>
            </Reveal>
            <Reveal className="footer-col" delay={240}>
                <h4>TENTANG KAMI</h4>
                <a href="https://www.bgn.go.id/">Profil</a>
            </Reveal>
            <Reveal className="footer-col" delay={320}>
                <h4>SOSIAL MEDIA</h4>
                <div className="app-downloads">
                    <a href="https://www.instagram.com/sppgcilodong02/?hl=id"><img src="assets/img/instagram.png" alt="" /></a>
                    <a href="https://www.facebook.com/p/Badan-Gizi-Nasional-Republik-Indonesia-61572906507007/"><img src="assets/img/facebook.png" alt="" /></a>
                    <a href="https://www.tiktok.com/@sppgcilodong02dpk?_r=1&_t=ZS-95iKcIhBYjE"><img src="assets/img/tik-tok.png" alt="" /></a>
                </div>
            </Reveal>

            <div className="footer-credits">
                <p>
                    Kredit gambar: foto sampul dan foto menu diambil dari{' '}
                    <a href="https://afu.id/nasional/ahli-mbg-sah-secara-konstitusi-tapi-tata-kelola-harus-dibenahi" target="_blank" rel="noopener noreferrer">afu.id</a>,
                    digunakan untuk kebutuhan ilustrasi non-komersial dalam proyek akademik ini.
                    Ilustrasi siswa pada halaman Login/Daftar dibuat oleh penulis menggunakan Canva.
                </p>
            </div>

            <div className="footer-copyright">
                <p>© {new Date().getFullYear()} ReqIt All rights reserved.</p>
            </div>

            {children}
        </footer>
    );
}

export default Footer;
