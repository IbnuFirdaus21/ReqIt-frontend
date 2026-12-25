import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/api';
import { allergyLabel } from '../constants/allergies';
import './Register.css';

function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        nis: '',
        password: '',
        confirmPassword: '',
        allergies: ''
    });
    const [hasAllergy, setHasAllergy] = useState(false);
    const [allergyType, setAllergyType] = useState('');
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleAllergyChange = (e) => {
        const isYes = e.target.value === 'yes';
        setHasAllergy(isYes);
        if (!isYes) {
            setAllergyType('');
            setFormData(prev => ({ ...prev, allergies: '' }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');

        if (formData.password.length < 6) {
            setError('Password minimal 6 karakter');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Password dan konfirmasi password tidak cocok');
            return;
        }

        if (hasAllergy && !allergyType) {
            setError('Mohon pilih jenis alergi: reaksi medis atau sekadar tidak suka');
            return;
        }

        if (hasAllergy && !formData.allergies.trim()) {
            setError('Mohon sebutkan minimal satu alergi atau makanan yang tidak disukai');
            return;
        }

        setLoading(true);
        try {
            const { allergies = [] } = await registerUser({
                email: formData.email,
                nis: formData.nis,
                password: formData.password,
                hasAllergy,
                allergyType: hasAllergy ? allergyType : null,
                allergiesDetails: formData.allergies
            });
            if (allergies.length > 0) {
                // Beri waktu untuk memeriksa alergi yang tercatat
                setSuccessMessage(`Registrasi berhasil! Alergi tercatat: ${allergies.map(allergyLabel).join(', ')}. Mengalihkan ke halaman login...`);
                setTimeout(() => navigate('/login'), 4000);
            } else {
                setSuccessMessage('Registrasi berhasil! Mengalihkan ke halaman login...');
                setTimeout(() => navigate('/login'), 1200);
            }
        } catch (err) {
            setError(err.message || 'Terjadi kesalahan');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">
            <div className="top-nav">
                <Link to="/login">Login</Link>
                <Link to="/register" className="active">Register</Link>
            </div>

            <div className="wrapper">
                <div className="left-content">
                    <h2>Selamat Datang</h2>
                    <h1>ReqIt</h1>
                    <p>Tolong Register dan isi data diri kamu</p>
                    <img src="assets/img/mbg.png" alt="Illustration" />
                </div>

                <div className="right-content">
                    <h3 className="form-title">Register</h3>
                    {error && <div key={error} className="error-message">{error}</div>}
                    {successMessage && (
                        <div className="notice-ok" style={{
                            backgroundColor: '#e8f5e9',
                            color: '#2D6A4F',
                            padding: '10px 14px',
                            borderRadius: '8px',
                            fontSize: '13px',
                            marginBottom: '14px'
                        }}>
                            {successMessage}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <input
                                type="text"
                                name="nis"
                                placeholder="Nomor Induk Sekolah (NIS)"
                                value={formData.nis}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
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
                                type={showConfirmPassword ? 'text' : 'password'}
                                name="confirmPassword"
                                placeholder="Konfirmasi Password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                            <span
                                className="eye-btn"
                                onClick={() => setShowConfirmPassword(prev => !prev)}
                                title={showConfirmPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                            >
                                {showConfirmPassword ? '🙈' : '👁️'}
                            </span>
                        </div>

                        <div className="allergy-section">
                            <label className="allergy-label">Apakah kamu memiliki alergi makanan?</label>
                            <div className="radio-group">
                                <label className="radio-option">
                                    <input
                                        type="radio"
                                        name="hasAllergy"
                                        value="yes"
                                        onChange={handleAllergyChange}
                                    />
                                    <span>Ya</span>
                                </label>
                                <label className="radio-option">
                                    <input
                                        type="radio"
                                        name="hasAllergy"
                                        value="no"
                                        onChange={handleAllergyChange}
                                        defaultChecked
                                    />
                                    <span>Tidak</span>
                                </label>
                            </div>
                        </div>

                        {hasAllergy && (
                            <>
                                <div className="allergy-type-section">
                                    <label className="allergy-label">Jenis alergi ini apa?</label>
                                    <div className="radio-group">
                                        <label className="radio-option">
                                            <input
                                                type="radio"
                                                name="allergyType"
                                                value="medis"
                                                checked={allergyType === 'medis'}
                                                onChange={(e) => setAllergyType(e.target.value)}
                                            />
                                            <span>Alergi (reaksi medis)</span>
                                        </label>
                                        <label className="radio-option">
                                            <input
                                                type="radio"
                                                name="allergyType"
                                                value="preferensi"
                                                checked={allergyType === 'preferensi'}
                                                onChange={(e) => setAllergyType(e.target.value)}
                                            />
                                            <span>Tidak suka (preferensi)</span>
                                        </label>
                                    </div>
                                    <small className="input-hint">
                                        Pilih "Alergi" kalau tubuhmu bereaksi (gatal, sesak, bengkak, dll).
                                        Pilih "Tidak suka" kalau kamu cuma nggak suka rasanya walau aman dimakan.
                                    </small>
                                </div>

                                <div className="input-group">
                                    <input
                                        type="text"
                                        name="allergies"
                                        placeholder="Sebutkan alergi atau makanannya"
                                        maxLength={300}
                                        value={formData.allergies}
                                        onChange={handleChange}
                                    />
                                    <small className="input-hint">Pisahkan dengan koma. Contoh: susu, telur, nanas</small>
                                </div>
                            </>
                        )}

                        <button type="submit" className="btn-submit" disabled={loading || Boolean(successMessage)}>
                            {loading ? 'Processing...' : 'Daftar'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Register;
