import React from 'react';
import Reveal from '../common/Reveal';

const ABOUT_FEATURES = [
    { title: 'Menu Harian', description: 'Pantau menu MBG hari ini secara real-time.' },
    { title: 'Request Menu', description: 'Sampaikan permintaan menu favoritmu.' },
    { title: 'Rating & Saran', description: 'Beri penilaian dan masukan atas menu yang disajikan.' },
    { title: 'Chatbot Luna', description: 'Tanya jawab seputar menu dan nutrisi MBG.' },
    { title: 'Info Alergi', description: 'Cantumkan kondisi alergi agar tercatat oleh pihak dapur.' }
];

function AboutSection() {
    return (
        <section className="about">
            <div className="about-content">
                <Reveal as="h2">Apa itu ReqIt?</Reveal>
                <Reveal as="p" delay={80}>
                    ReqIt adalah sebuah platform digital berbasis website yang dirancang sebagai "Jembatan Komunikasi" interaktif antara penyelenggara program Makan Bergizi Gratis (Dapur MBG) dengan siswa sebagai penerima manfaat.
                </Reveal>
                <Reveal as="p" delay={160} style={{ marginTop: '15px' }}>
                    Melalui ReqIt, siswa dapat memantau menu harian secara transparan, mengajukan permintaan menu favorit,
                    memberikan rating dan saran, serta mencantumkan preferensi maupun kondisi alergi mereka. Setiap masukan
                    berupa teks bebas yang dikirim siswa diproses secara otomatis oleh sistem di balik layar, sehingga data
                    yang diterima pihak Dapur MBG sudah lebih terstruktur dan mudah digunakan untuk perencanaan menu ke depannya.
                </Reveal>
                <div className="about-features">
                    {ABOUT_FEATURES.map((feature, index) => (
                        <Reveal key={feature.title} className="about-feature-item" delay={index * 90}>
                            <h5>{feature.title}</h5>
                            <p>{feature.description}</p>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default AboutSection;
