import React from 'react';

const renderStars = (rating) => {
    const numRating = Number(rating) || 0;
    return [...Array(5)].map((_, index) => (
        <i
            key={index}
            className={`fas fa-star ${index < numRating ? '' : 'gray'}`}
        ></i>
    ));
};

function MessagesPanel({ isActive, activeTab, onSelectPage, ratingData, suggestionData }) {
    return (
        <div className={`content-area ${isActive ? 'active' : ''}`}>
            <div className="tabs">
                <div
                    className={`tab ${activeTab === 'penilaian' ? 'active' : ''}`}
                    onClick={() => onSelectPage('page-penilaian')}
                >
                    Penilaian
                </div>
                <div
                    className={`tab ${activeTab === 'saran' ? 'active' : ''}`}
                    onClick={() => onSelectPage('page-saran-list')}
                >
                    Saran
                </div>
            </div>

            {activeTab === 'penilaian' && (
                <div className="message-grid">
                    {ratingData && ratingData.length > 0 ? (
                        ratingData.map((item) => (
                            <div key={item.id} className="msg-card">
                                <div className="msg-header">
                                    <div className="avatar" style={{ background: '#4CC9F0' }}>
                                        {item.email.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <h4 className="user-name">{item.email}</h4>
                                        <span className="timestamp">{new Date(item.created_at).toLocaleString()}</span>
                                    </div>
                                </div>
                                <div className="stars">
                                    {renderStars(item.rating)}
                                </div>
                                <p className="msg-body">{item.comment || 'Tidak ada komentar'}</p>
                                <div className="msg-arrow">
                                    <i className="fas fa-chevron-right"></i>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p style={{ padding: '20px' }}>Belum ada penilaian.</p>
                    )}
                </div>
            )}

            {activeTab === 'saran' && (
                <div className="message-grid">
                    {suggestionData && suggestionData.length > 0 ? (
                        suggestionData.map((item) => (
                            <div key={item.id} className="msg-card">
                                <div className="msg-header">
                                    <div className="avatar" style={{ background: '#9B5DE5' }}>
                                        {item.email.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <h4 className="user-name">{item.email}</h4>
                                        <span className="timestamp">{new Date(item.created_at).toLocaleString()}</span>
                                    </div>
                                </div>
                                <p className="msg-body">{item.message}</p>
                                <div className="msg-arrow">
                                    <i className="fas fa-chevron-right"></i>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p style={{ padding: '20px' }}>Belum ada saran.</p>
                    )}
                </div>
            )}
        </div>
    );
}

export default MessagesPanel;
