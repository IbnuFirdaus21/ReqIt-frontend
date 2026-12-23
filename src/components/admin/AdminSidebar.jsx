import React from 'react';

function AdminSidebar({ activePage, onSelectPage }) {
    return (
        <div className="sidebar">
            <div className="logo">ReqIt</div>
            <div className="sidebar-label">Dashboard</div>
            <div className="sidebar-nav">
                <div
                    className={`nav-item ${activePage === 'page-home' ? 'active' : ''}`}
                    onClick={() => onSelectPage('page-home')}
                >
                    <i className="far fa-smile"></i> Request Menu
                </div>
                <div
                    className={`nav-item ${activePage === 'page-update' ? 'active' : ''}`}
                    onClick={() => onSelectPage('page-update')}
                >
                    <i className="far fa-edit"></i> Menu Update
                </div>
                <div
                    className={`nav-item ${(activePage === 'page-penilaian' || activePage === 'page-saran-list') ? 'active' : ''}`}
                    onClick={() => onSelectPage('page-penilaian')}
                >
                    <i className="far fa-envelope"></i> Lihat Pesan
                </div>
                <div
                    className={`nav-item ${activePage === 'page-allergies' ? 'active' : ''}`}
                    onClick={() => onSelectPage('page-allergies')}
                >
                    <i className="fas fa-allergies"></i> Data Alergi
                </div>
            </div>
        </div>
    );
}

export default AdminSidebar;
