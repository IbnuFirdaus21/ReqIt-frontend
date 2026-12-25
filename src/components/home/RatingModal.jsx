import React, { useEffect, useRef, useState } from 'react';
import { sendRating } from '../../services/api';
import { useSubmit } from '../../hooks/useSubmit';

function RatingModal({ isOpen, menu, user, isLoggedIn, onClose, onRequireAuth }) {
    const [selectedRating, setSelectedRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [ratingComment, setRatingComment] = useState('');
    const [ratingMessage, setRatingMessage] = useState('');

    const closeTimer = useRef(null);

    useEffect(() => {
        // Batalkan tutup otomatis dari kiriman sebelumnya
        clearTimeout(closeTimer.current);
        if (isOpen) {
            setSelectedRating(0);
            setHoverRating(0);
            setRatingComment('');
            setRatingMessage('');
        }
    }, [isOpen, menu?.id, menu?.name]);

    const handleCancel = () => {
        setSelectedRating(0);
        setHoverRating(0);
        setRatingComment('');
        setRatingMessage('');
        onClose();
    };

    const [handleSubmit, isSending] = useSubmit(async () => {
        if (!isLoggedIn || !user) {
            onRequireAuth();
            return;
        }
        if (!selectedRating) {
            setRatingMessage('Mohon pilih rating terlebih dahulu.');
            return;
        }
        try {
            await sendRating(user.id, menu?.id ?? null, selectedRating, ratingComment);
            setRatingMessage('Rating berhasil dikirim! Terima kasih.');
            closeTimer.current = setTimeout(handleCancel, 1500);
        } catch (err) {
            setRatingMessage(err.message || 'Terjadi kesalahan.');
        }
    });

    return (
        <div className={`modal ${isOpen ? 'show' : ''}`} id="ratingModal">
            <div className="modal-box">
                <h4 id="menuTitle">
                    {menu?.name ? `Nilai ${menu.name}!` : 'Nilai Makanan Hari Ini!'}
                </h4>
                <p className="modal-subtitle">
                    Bantu kami meningkatkan kualitas makanan kamu agar sesuai dengan selera kamu dengan memberi kami penilaian di sini!
                </p>
                <div className="star-select">
                    {[1, 2, 3, 4, 5].map((star) => {
                        const active = (hoverRating || selectedRating) >= star;
                        return (
                            <button
                                type="button"
                                key={star}
                                aria-label={`${star} bintang`}
                                aria-pressed={selectedRating === star}
                                className={active ? 'active' : ''}
                                onMouseEnter={() => setHoverRating(star)}
                                onMouseLeave={() => setHoverRating(0)}
                                onClick={() => setSelectedRating(star)}
                            >
                                {active ? '★' : '☆'}
                            </button>
                        );
                    })}
                </div>
                <p style={{ fontSize: '12px', fontWeight: 'bold', marginBottom: '5px' }}>
                    Bisakah Anda memberi tahu kami lebih lanjut?
                </p>
                <textarea
                    placeholder="Tambahkan umpan balik"
                    maxLength={1000}
                    value={ratingComment}
                    onChange={(e) => {
                        setRatingComment(e.target.value);
                        if (ratingMessage) setRatingMessage('');
                    }}
                />
                {ratingMessage && (
                    <p
                        key={ratingMessage}
                        className={ratingMessage.includes('berhasil') ? 'notice-ok' : 'notice-error'}
                        style={{
                            marginTop: '5px',
                            fontSize: '12px',
                            color: ratingMessage.includes('berhasil') ? '#2D6A4F' : '#dc3545'
                        }}
                    >
                        {ratingMessage}
                    </p>
                )}
                <div className="modal-actions">
                    <button className="btn-cancel" type="button" onClick={handleCancel}>Batal</button>
                    <button className="btn-confirm" type="button" disabled={isSending} onClick={() => handleSubmit()}>{isSending ? 'Mengirim...' : 'Kirim'}</button>
                </div>
            </div>
        </div>
    );
}

export default RatingModal;
