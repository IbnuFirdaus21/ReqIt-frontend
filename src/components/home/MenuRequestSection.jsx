import React, { useState } from 'react';
import { sendRequest } from '../../services/api';

function MenuRequestSection({ isLoggedIn, user, onRequireAuth }) {
    const [requestMessage, setRequestMessage] = useState('');
    const [requestNotif, setRequestNotif] = useState('');

    const handleSendRequest = async () => {
        if (!isLoggedIn || !user) {
            onRequireAuth();
            return;
        }
        const menuName = requestMessage.trim();
        if (!menuName) {
            setRequestNotif('Mohon masukkan nama menu yang ingin direquest.');
            return;
        }
        try {
            await sendRequest(user.id, menuName);
            setRequestMessage('');
            setRequestNotif('Request berhasil dikirim! Terima kasih.');
        } catch (err) {
            setRequestNotif(err.message || 'Terjadi kesalahan.');
        }
    };

    return (
        <section className="request" id="request">
            <h3>Kirim menu permintaan anda</h3>
            <div className="request-input-container">
                <input
                    type="text"
                    placeholder="Tulis permintaan anda"
                    value={requestMessage}
                    onChange={(e) => setRequestMessage(e.target.value)}
                    onFocus={onRequireAuth}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSendRequest();
                    }}
                />
                <button className="btn-send" type="button" onClick={handleSendRequest}>➤</button>
            </div>
            {requestNotif && (
                <p style={{ color: requestNotif.includes('berhasil') ? 'green' : 'red', marginTop: '10px' }}>
                    {requestNotif}
                </p>
            )}
            <p style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
                Hanya satu request per hari. Masukkan satu menu makanan saja.
            </p>
        </section>
    );
}

export default MenuRequestSection;
