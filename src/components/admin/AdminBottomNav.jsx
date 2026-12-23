import React from 'react';

function AdminBottomNav({ activePage, onSelectPage }) {
    return (
        <nav className="admin-bottom-nav">
            <button
                type="button"
                className={`admin-bottom-nav-item ${activePage === 'page-home' ? 'active' : ''}`}
                onClick={() => onSelectPage('page-home')}
            >
                <i className="fas fa-utensils"></i>
                <span>Request</span>
            </button>
            <button
                type="button"
                className={`admin-bottom-nav-item ${activePage === 'page-update' ? 'active' : ''}`}
                onClick={() => onSelectPage('page-update')}
            >
                <i className="fas fa-edit"></i>
                <span>Menu</span>
            </button>
            <button
                type="button"
                className={`admin-bottom-nav-item ${activePage === 'page-penilaian' || activePage === 'page-saran-list' ? 'active' : ''}`}
                onClick={() => onSelectPage('page-penilaian')}
            >
                <i className="fas fa-envelope"></i>
                <span>Pesan</span>
            </button>
            <button
                type="button"
                className={`admin-bottom-nav-item ${activePage === 'page-allergies' ? 'active' : ''}`}
                onClick={() => onSelectPage('page-allergies')}
            >
                <i className="fas fa-hand-paper"></i>
                <span>Alergi</span>
            </button>
        </nav>
    );
}

export default AdminBottomNav;
