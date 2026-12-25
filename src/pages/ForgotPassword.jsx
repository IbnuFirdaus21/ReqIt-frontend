import React, { useCallback, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSubmit } from '../hooks/useSubmit';
import { requestPasswordReset } from '../services/api';
import './Login.css';

function ForgotPassword() {
    const loginPath = useLocation().state?.from === '/login_admin' ? '/login_admin' : '/login';
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const [send, isSending] = useSubmit(useCallback(async () => {
        setError('');
        setSuccessMessage('');
        try {
            const data = await requestPasswordReset(email);
            setSuccessMessage(`${data.message} Cek inbox dan folder spam, link-nya berlaku 30 menit.`);
        } catch (err) {
            setError(err.message);
        }
    }, [email]));

    const handleSubmit = (e) => {
        e.preventDefault();
        send();
    };

    return (
        <div className="login-page">
            <div className="wrapper">
                <div className="left-content">
                    <h2>Lupa Password</h2>
                    <h1>ReqIt</h1>
                    <img src="/assets/img/mbg.png" alt="" />
                </div>
                <div className="right-content">
                    <h3 className="form-title">Lupa Password</h3>
                    <p className="form-hint">Masukkan email akun kamu. Kami kirim link untuk membuat password baru.</p>
                    {error && <div key={error} className="error-message" role="alert">{error}</div>}
                    {successMessage && <div className="notice-ok form-success" role="status">{successMessage}</div>}
                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                aria-label="Email"
                                autoComplete="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="btn-submit" disabled={isSending}>
                            {isSending ? 'Mengirim...' : 'Kirim Link'}
                        </button>
                    </form>
                    <Link to={loginPath} className="form-back">Kembali ke Login</Link>
                </div>
            </div>
        </div>
    );
}

export default ForgotPassword;
