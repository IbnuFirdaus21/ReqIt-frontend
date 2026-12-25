import React, { useCallback, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSubmit } from '../hooks/useSubmit';
import { resetPassword } from '../services/api';
import './Login.css';

function ResetPassword() {
    const token = useLocation().hash.slice(1);
    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loginPath, setLoginPath] = useState('');

    const [save, isSaving] = useSubmit(useCallback(async () => {
        setError('');
        if (password.length < 6) {
            setError('Password minimal 6 karakter');
            return;
        }
        if (password !== confirmPassword) {
            setError('Password dan konfirmasi password tidak cocok');
            return;
        }
        try {
            const data = await resetPassword(token, password);
            setLoginPath(data.role === 'admin' ? '/login_admin' : '/login');
        } catch (err) {
            setError(err.message);
        }
    }, [token, password, confirmPassword]));

    const handleSubmit = (e) => {
        e.preventDefault();
        save();
    };

    const renderContent = () => {
        if (!token) {
            return (
                <>
                    <p className="form-hint">Link-nya tidak lengkap. Buka lagi link dari email, atau minta yang baru.</p>
                    <Link to="/forgot-password" className="form-back">Minta link baru</Link>
                </>
            );
        }
        if (loginPath) {
            return (
                <>
                    <div className="notice-ok form-success" role="status">Password berhasil diganti. Silakan login dengan password baru.</div>
                    <Link to={loginPath} className="form-back">Ke halaman Login</Link>
                </>
            );
        }
        return (
            <>
                {error && <div key={error} className="error-message" role="alert">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            placeholder="Password baru (minimal 6 karakter)"
                            aria-label="Password baru"
                            autoComplete="new-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <span
                            className="eye-btn"
                            onClick={() => setShowPassword(prev => !prev)}
                            title={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                        >
                            {showPassword ? '🙈' : '👁️'}
                        </span>
                    </div>
                    <div className="input-group">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            name="confirmPassword"
                            placeholder="Ulangi password baru"
                            aria-label="Ulangi password baru"
                            autoComplete="new-password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn-submit" disabled={isSaving}>
                        {isSaving ? 'Menyimpan...' : 'Simpan Password'}
                    </button>
                </form>
                <Link to="/forgot-password" className="form-back">Minta link baru</Link>
            </>
        );
    };

    return (
        <div className="login-page">
            <div className="wrapper">
                <div className="left-content">
                    <h2>Password Baru</h2>
                    <h1>ReqIt</h1>
                    <img src="/assets/img/mbg.png" alt="" />
                </div>
                <div className="right-content">
                    <h3 className="form-title">Buat Password Baru</h3>
                    {renderContent()}
                </div>
            </div>
        </div>
    );
}

export default ResetPassword;
