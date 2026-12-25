import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Navbar({ isLoggedIn, onLogout }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleToggleMenu = () => setIsMenuOpen(prev => !prev);
    const handleCloseMenu = () => setIsMenuOpen(false);

    return (
        <nav className="navbar">
            <div className="logo">ReqIt</div>
            <ul className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
                <li><a href="#hero" onClick={handleCloseMenu}>BERANDA</a></li>
                <li><a href="#menu-section" onClick={handleCloseMenu}>MENU HARI INI</a></li>
                <li><a href="#request" onClick={handleCloseMenu}>REQUEST</a></li>
                <li><a href="#feedback" onClick={handleCloseMenu}>SARAN</a></li>
                <li><a href="#footer" onClick={handleCloseMenu}>KONTAK</a></li>
                <li className="nav-menu-auth" style={{ marginTop: '20px' }}>
                    {isLoggedIn ? (
                        <button
                            className="btn-logout"
                            onClick={() => { onLogout(); handleCloseMenu(); }}
                            style={{
                                backgroundColor: '#dc3545',
                                color: 'white',
                                border: 'none',
                                padding: '10px 20px',
                                borderRadius: '50px',
                                cursor: 'pointer',
                                fontWeight: '600'
                            }}
                        >
                            Logout
                        </button>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <Link to="/login" className="login-link" onClick={handleCloseMenu}>LOGIN</Link>
                            <Link to="/register" className="btn-register" onClick={handleCloseMenu}>Register</Link>
                        </div>
                    )}
                </li>
            </ul>
            <div className="nav-auth">
                {isLoggedIn ? (
                    <button
                        className="btn-logout"
                        onClick={onLogout}
                        style={{
                            backgroundColor: '#dc3545',
                            color: 'white',
                            border: 'none',
                            padding: '8px 16px',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        Logout
                    </button>
                ) : (
                    <>
                        <Link to="/login" className="login-link">LOGIN</Link>
                        <Link to="/register" className="btn-register">Register</Link>
                    </>
                )}
            </div>
            <div
                className={`nav-overlay ${isMenuOpen ? 'open' : ''}`}
                onClick={handleCloseMenu}
            />
            <button
                type="button"
                aria-label={isMenuOpen ? 'Tutup menu' : 'Buka menu'}
                aria-expanded={isMenuOpen}
                className={`hamburger ${isMenuOpen ? 'open' : ''}`}
                onClick={handleToggleMenu}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>
        </nav>
    );
}

export default Navbar;
