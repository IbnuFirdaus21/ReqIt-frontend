import React, { useState } from 'react';
import Reveal from '../common/Reveal';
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
            <Reveal variant="left" className="feedback-container">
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
                    <p key={feedbackMessage} className={feedbackMessage.includes('berhasil') ? 'notice-ok' : 'notice-error'} style={{
                        color: feedbackMessage.includes('berhasil') ? '#2D6A4F' : '#dc3545',
                        marginTop: '12px',
                        fontSize: '13px'
                    }}>
                        {feedbackMessage}
                    </p>
                )}
            </Reveal>
        </section>
    );
}

export default FeedbackSection;
