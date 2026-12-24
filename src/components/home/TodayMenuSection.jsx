import React from 'react';
import Reveal from '../common/Reveal';
import { API_BASE_URL } from '../../constants';

function TodayMenuSection({ todayMenu, onOpenRating }) {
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
                            <div
                                className="stars-trigger"
                                onClick={() => onOpenRating(todayMenu.id, todayMenu.name)}
                            >
                                {[1, 2, 3, 4, 5].map((star) => <span key={star}>☆</span>)}
                            </div>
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
                            <p>Menu MBG belum diperbarui</p>
                        </div>
                        <div className="card-info">
                            <h4>Menu belum tersedia</h4>
                            <p>Admin sedang mempersiapkan menu untuk hari ini. Silahkan kembali lagi nanti.</p>
                        </div>
                    </div>
                )}
            </Reveal>
        </section>
    );
}

export default TodayMenuSection;
