import React, { useState } from 'react';
import { sendFeedback } from '../../services/api';

function FeedbackSection({ isLoggedIn, user, onRequireAuth }) {
    const [feedbackText, setFeedbackText] = useState('');
    const [feedbackMessage, setFeedbackMessage] = useState('');

    const handleSendFeedback = async () => {
        if (!isLoggedIn || !user) {
            onRequireAuth();
            return;
        }
        const message = feedbackText.trim();
        if (!message) {
            setFeedbackMessage('Mohon tulis saran terlebih dahulu.');
            return;
        }
        try {
            await sendFeedback(user.id, message);
            setFeedbackMessage('Saran berhasil dikirim! Terima kasih.');
            setFeedbackText('');
        } catch (err) {
            setFeedbackMessage(err.message || 'Terjadi kesalahan.');
        }
    };

    return (
        <section className="feedback" id="feedback">
            <div className="feedback-container">
                <h3>Kirim Saran Anda</h3>
                <p className="feedback-subtitle">
                    Bantu kami meningkatkan kualitas program MBG dengan saran kamu
                </p>
                <textarea
                    placeholder="Tulis saran atau masukan kamu di sini..."
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    onFocus={onRequireAuth}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            e.stopPropagation();
                            if (isLoggedIn) handleSendFeedback();
                        }
                    }}
                />
                <button className="btn-submit" type="button" onClick={handleSendFeedback}>
                    Kirim Saran
                </button>
                {feedbackMessage && (
                    <p style={{
                        color: feedbackMessage.includes('berhasil') ? '#2D6A4F' : '#dc3545',
                        marginTop: '12px',
                        fontSize: '13px'
                    }}>
                        {feedbackMessage}
                    </p>
                )}
            </div>
        </section>
    );
}

export default FeedbackSection;
