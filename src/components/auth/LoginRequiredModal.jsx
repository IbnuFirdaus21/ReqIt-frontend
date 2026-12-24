import React from 'react';
import { useNavigate } from 'react-router-dom';

function LoginRequiredModal({ isOpen, onClose }) {
    const navigate = useNavigate();

    return (
        <div
            className={`login-modal ${isOpen ? 'show' : ''}`}
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
            style={{
                position: 'fixed', inset: 0,
                background: 'rgba(0,0,0,0.45)',
                alignItems: 'center', justifyContent: 'center',
                zIndex: 2000, padding: '20px'
            }}
        >
            <div style={{
                background: 'white',
                borderRadius: '24px',
                padding: '32px 28px 24px',
                width: '100%',
                maxWidth: '340px',
                textAlign: 'center',
                boxShadow: '0 20px 60px rgba(0,0,0,0.15)'
            }}>
                <div style={{
                    width: '60px', height: '60px',
                    background: '#EAF3DE',
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 20px',
                    fontSize: '28px'
                }}>
                    🔒
                </div>
                <h4 style={{
                    margin: '0 0 8px',
                    fontSize: '17px',
                    fontWeight: '600',
                    color: '#1a1a1a'
                }}>
                    Login diperlukan
                </h4>
                <p style={{
                    margin: '0 0 24px',
                    fontSize: '13px',
                    color: '#888',
                    lineHeight: '1.6'
                }}>
                    Untuk menggunakan fitur ini, silakan login atau buat akun baru terlebih dahulu.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
                    <button
                        type="button"
                        onClick={() => { onClose(); navigate('/login'); }}
                        style={{
                            width: '100%', padding: '13px',
                            background: '#3F6F4E', color: 'white',
                            border: 'none', borderRadius: '50px',
                            fontSize: '14px', fontWeight: '600',
                            cursor: 'pointer'
                        }}
                    >
                        Login
                    </button>
                    <button
                        type="button"
                        onClick={() => { onClose(); navigate('/register'); }}
                        style={{
                            width: '100%', padding: '13px',
                            background: 'white', color: '#3F6F4E',
                            border: '1.5px solid #3F6F4E', borderRadius: '50px',
                            fontSize: '14px', fontWeight: '600',
                            cursor: 'pointer'
                        }}
                    >
                        Daftar sekarang
                    </button>
                </div>
                <button
                    type="button"
                    onClick={onClose}
                    style={{
                        background: 'none', border: 'none',
                        fontSize: '13px', color: '#aaa',
                        cursor: 'pointer', padding: '4px 12px'
                    }}
                >
                    Tutup
                </button>
            </div>
        </div>
    );
}

export default LoginRequiredModal;
