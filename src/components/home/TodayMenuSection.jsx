import React from 'react';
import Reveal from '../common/Reveal';
import { API_BASE_URL } from '../../constants';

function TodayMenuSection({ todayMenu, hasLoadError, onOpenRating }) {
    return (
        <section className="menu-section" id="menu-section">
            <Reveal className="menu-tabs">
                <span className="active">MAKANAN BERGIZI HARI INI</span>
            </Reveal>
            <Reveal key={todayMenu ? 'menu' : 'kosong'} variant="scale" className="menu-container">
                {todayMenu ? (
                    <div className="menu-card">
                        <div className="menu-card-media">
                            {todayMenu.image ? (
                                <img src={`${API_BASE_URL}${todayMenu.image}`} alt={todayMenu.name} />
                            ) : (
                                <img src="assets/img/menu 1.jpg" alt="Menu placeholder" />
                            )}
                        </div>
                        <div className="card-info">
                            <h4>{todayMenu.name}</h4>
                            <p>{todayMenu.description}</p>
                            <button
                                type="button"
                                aria-label={`Beri rating untuk ${todayMenu.name}`}
                                className="stars-trigger"
                                onClick={() => onOpenRating(todayMenu.id, todayMenu.name)}
                            >
                                {[1, 2, 3, 4, 5].map((star) => <span key={star}>☆</span>)}
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="menu-card">
                        <div style={{
                            backgroundColor: '#f0f0f0',
                            height: '200px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: '8px'
                        }}>
                            <p>{hasLoadError ? 'Menu gagal dimuat' : 'Menu MBG belum diperbarui'}</p>
                        </div>
                        <div className="card-info">
                            <h4>{hasLoadError ? 'Tidak bisa memuat menu' : 'Menu belum tersedia'}</h4>
                            <p>
                                {hasLoadError
                                    ? 'Server sedang tidak bisa dihubungi. Coba muat ulang halaman ini sebentar lagi.'
                                    : 'Admin sedang mempersiapkan menu untuk hari ini. Silahkan kembali lagi nanti.'}
                            </p>
                        </div>
                    </div>
                )}
            </Reveal>
        </section>
    );
}

export default TodayMenuSection;
