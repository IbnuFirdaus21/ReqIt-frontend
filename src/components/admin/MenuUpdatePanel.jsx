import React, { useEffect, useRef, useState } from 'react';
import { fetchTodayMenu, uploadMenu } from '../../services/api';
import { API_BASE_URL } from '../../constants';
import { useSubmit } from '../../hooks/useSubmit';

function MenuUpdatePanel({ isActive }) {
    const [menuForm, setMenuForm] = useState({
        name: '',
        description: '',
        image: null
    });
    const [previewUrl, setPreviewUrl] = useState('');
    const [menuSubmitMessage, setMenuSubmitMessage] = useState('');
    const [currentMenu, setCurrentMenu] = useState(null);
    const fileInputRef = useRef(null);

    // Isi form dengan menu hari ini supaya admin tahu apa yang sudah tayang
    const loadCurrentMenu = async () => {
        const menu = await fetchTodayMenu();
        setCurrentMenu(menu);
        if (menu) {
            setMenuForm({ name: menu.name, description: menu.description, image: null });
        }
    };

    useEffect(() => {
        loadCurrentMenu().catch(err => console.error('Gagal memuat menu hari ini:', err));
    }, []);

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

    const [submitMenu, isUploading] = useSubmit(async () => {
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
            if (fileInputRef.current) fileInputRef.current.value = '';
            await loadCurrentMenu().catch(() => {});
        } catch (err) {
            setMenuSubmitMessage(err.message || 'Gagal mengunggah menu.');
        }
    });

    const handleMenuSubmit = (e) => {
        e.preventDefault();
        submitMenu();
    };

    const imageUrl = previewUrl || (currentMenu?.image ? `${API_BASE_URL}${currentMenu.image}` : '');

    return (
        <div className={`content-area ${isActive ? 'active' : ''}`}>
            <h2 className="page-title">Menu Update</h2>
            <p className="menu-status">
                {currentMenu
                    ? 'Menu hari ini sudah tayang. Mengunggah lagi akan mengubah menu tersebut.'
                    : 'Menu hari ini belum diunggah.'}
            </p>
            <form onSubmit={handleMenuSubmit} className="menu-form-grid">
                <div className="chart-container image-upload-section">
                    <h4 className="section-title">Gambar Menu</h4>
                    <div className="image-placeholder">
                        {imageUrl ? (
                            <img
                                src={imageUrl}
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
                        {imageUrl ? 'Ganti gambar' : 'Tambah'}
                    </button>
                </div>

                <div className="chart-container">
                    <h4 className="section-title">Informasi General</h4>
                    <label className="form-label">Nama Menu</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Masukkan Nama Menu"
                        maxLength={100}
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
                        maxLength={500}
                        className="form-textarea"
                        value={menuForm.description}
                        onChange={handleMenuChange}
                        required
                    />
                    <button type="submit" className="btn-upload" disabled={isUploading}>
                        {isUploading ? 'Mengunggah...' : 'Unggah'}
                    </button>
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
