import React, { useState } from 'react';
import Reveal from '../common/Reveal';
import { sendRequest } from '../../services/api';
import { useSubmit } from '../../hooks/useSubmit';

function MenuRequestSection({ isLoggedIn, user, onRequireAuth }) {
    const [requestMessage, setRequestMessage] = useState('');
    const [requestNotif, setRequestNotif] = useState('');

    const [handleSendRequest, isSending] = useSubmit(async () => {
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
    });

    return (
        <section className="request" id="request">
            <Reveal as="h3">Kirim menu permintaan anda</Reveal>
            <Reveal className="request-input-container" delay={100}>
                <input
                    type="text"
                    placeholder="Tulis permintaan anda"
                    maxLength={100}
                    value={requestMessage}
                    onChange={(e) => setRequestMessage(e.target.value)}
                    onFocus={onRequireAuth}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSendRequest();
                    }}
                />
                <button className="btn-send" type="button" aria-label="Kirim request" disabled={isSending} onClick={() => handleSendRequest()}>➤</button>
            </Reveal>
            {requestNotif && (
                <p key={requestNotif} className={requestNotif.includes('berhasil') ? 'notice-ok' : 'notice-error'} style={{ color: requestNotif.includes('berhasil') ? 'green' : 'red', marginTop: '10px' }}>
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
