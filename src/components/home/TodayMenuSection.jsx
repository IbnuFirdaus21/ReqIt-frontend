import React from 'react';
import { API_BASE_URL } from '../../constants';

function TodayMenuSection({ todayMenu, onOpenRating }) {
    return (
        <section className="menu-section" id="menu-section">
            <div className="menu-tabs">
                <span className="active">MAKANAN BERGIZI HARI INI</span>
            </div>
            <div className="menu-container">
                {todayMenu ? (
                    <div className="menu-card">
                        {todayMenu.image ? (
                            <img src={`${API_BASE_URL}${todayMenu.image}`} alt={todayMenu.name} />
                        ) : (
                            <img src="assets/img/menu 1.jpg" alt="Menu placeholder" />
                        )}
                        <div className="card-info">
                            <h4>{todayMenu.name}</h4>
                            <p>{todayMenu.description}</p>
                            <div
                                className="stars-trigger"
                                onClick={() => onOpenRating(todayMenu.id, todayMenu.name)}
                            >
                                ☆☆☆☆☆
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
            </div>
        </section>
    );
}

export default TodayMenuSection;
