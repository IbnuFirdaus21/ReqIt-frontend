import React, { useEffect, useRef, useState } from 'react';
import { uploadMenu } from '../../services/api';

function MenuUpdatePanel({ isActive }) {
    const [menuForm, setMenuForm] = useState({
        name: '',
        description: '',
        image: null
    });
    const [previewUrl, setPreviewUrl] = useState('');
    const [menuSubmitMessage, setMenuSubmitMessage] = useState('');
    const fileInputRef = useRef(null);

    useEffect(() => {
        if (!menuForm.image) {
            setPreviewUrl('');
            return undefined;
        }
        const objectUrl = URL.createObjectURL(menuForm.image);
        setPreviewUrl(objectUrl);
        return () => URL.revokeObjectURL(objectUrl);
    }, [menuForm.image]);

    const handleMenuChange = (e) => {
        setMenuForm(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setMenuForm(prev => ({
                ...prev,
                image: file
            }));
        }
    };

    const handleMenuSubmit = async (e) => {
        e.preventDefault();
        setMenuSubmitMessage('');

        if (!menuForm.name || !menuForm.description) {
            setMenuSubmitMessage('Nama dan deskripsi menu harus diisi.');
            return;
        }

        const formData = new FormData();
        formData.append('name', menuForm.name);
        formData.append('description', menuForm.description);
        if (menuForm.image) {
            formData.append('image', menuForm.image);
        }

        try {
            await uploadMenu(formData);
            setMenuSubmitMessage('Menu berhasil diperbarui!');
            setMenuForm({ name: '', description: '', image: null });
            if (fileInputRef.current) fileInputRef.current.value = '';
        } catch (err) {
            setMenuSubmitMessage(err.message || 'Gagal mengunggah menu.');
        }
    };

    return (
        <div className={`content-area ${isActive ? 'active' : ''}`}>
            <h2 className="page-title">Menu Update</h2>
            <form onSubmit={handleMenuSubmit} className="menu-form-grid">
                <div className="chart-container image-upload-section">
                    <h4 className="section-title">Gambar Menu</h4>
                    <div className="image-placeholder">
                        {previewUrl ? (
                            <img
                                src={previewUrl}
                                alt="Preview"
                                style={{ maxWidth: '100%', maxHeight: '100%', borderRadius: '15px' }}
                            />
                        ) : (
                            <i className="far fa-image"></i>
                        )}
                    </div>
                    <input
                        ref={fileInputRef}
                        type="file"
                        id="image-upload"
                        accept="image/*"
                        onChange={handleImageUpload}
                        style={{ display: 'none' }}
                    />
                    <button
                        type="button"
                        className="btn-add-image"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        Tambah
                    </button>
                </div>

                <div className="chart-container">
                    <h4 className="section-title">Informasi General</h4>
                    <label className="form-label">Nama Menu</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Masukkan Nama Menu"
                        className="form-input"
                        value={menuForm.name}
                        onChange={handleMenuChange}
                        required
                    />
                    <label className="form-label">Deskripsi</label>
                    <textarea
                        rows="5"
                        name="description"
                        placeholder="Deskripsi"
                        className="form-textarea"
                        value={menuForm.description}
                        onChange={handleMenuChange}
                        required
                    />
                    <button type="submit" className="btn-upload">Unggah</button>
                    {menuSubmitMessage && (
                        <p key={menuSubmitMessage} className={menuSubmitMessage.includes('berhasil') ? 'notice-ok' : 'notice-error'} style={{ marginTop: '10px', color: menuSubmitMessage.includes('berhasil') ? 'green' : 'red' }}>
                            {menuSubmitMessage}
                        </p>
                    )}
                </div>
            </form>
        </div>
    );
}

export default MenuUpdatePanel;
