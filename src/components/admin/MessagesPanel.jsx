import React from 'react';
import { matchesSearch } from '../../utils/search';

const renderStars = (rating) => {
    const numRating = Number(rating) || 0;
    return [...Array(5)].map((_, index) => (
        <i
            key={index}
            className={`fas fa-star ${index < numRating ? '' : 'gray'}`}
        ></i>
    ));
};

function MessagesPanel({ isActive, activeTab, onSelectPage, ratingData, suggestionData, searchQuery }) {
    const ratings = (ratingData || []).filter(item =>
        matchesSearch(searchQuery, item.email, item.comment, item.menu_name));
    const suggestions = (suggestionData || []).filter(item =>
        matchesSearch(searchQuery, item.email, item.message));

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
                    {ratings.length > 0 ? (
                        ratings.map((item) => (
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
                                {item.menu_name && <p className="msg-menu">{item.menu_name}</p>}
                                <div className="stars">
                                    {renderStars(item.rating)}
                                </div>
                                <p className="msg-body">{item.comment || 'Tidak ada komentar'}</p>
                            </div>
                        ))
                    ) : (
                        <p style={{ padding: '20px' }}>{searchQuery ? 'Tidak ada penilaian yang cocok.' : 'Belum ada penilaian.'}</p>
                    )}
                </div>
            )}

            {activeTab === 'saran' && (
                <div className="message-grid">
                    {suggestions.length > 0 ? (
                        suggestions.map((item) => (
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
                            </div>
                        ))
                    ) : (
                        <p style={{ padding: '20px' }}>{searchQuery ? 'Tidak ada saran yang cocok.' : 'Belum ada saran.'}</p>
                    )}
                </div>
            )}
        </div>
    );
}

export default MessagesPanel;
