import React, { useEffect, useRef, useState } from 'react';

function AdminHeader({ user, onLogout, showSearch, searchQuery, onSearchChange }) {
    const [showAvatarMenu, setShowAvatarMenu] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setShowAvatarMenu(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <header>
            {showSearch && (
                <div className="search-bar">
                    <i className="fas fa-search"></i>
                    <input
                        type="search"
                        placeholder="Cari nama, NIS, email, atau isi pesan"
                        aria-label="Cari"
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                </div>
            )}
            <div className="header-right">
                <div ref={dropdownRef} className="admin-avatar-dropdown">
                    <button
                        type="button"
                        className="admin-avatar-btn"
                        onClick={() => setShowAvatarMenu(prev => !prev)}
                    >
                        {user?.email?.charAt(0).toUpperCase() || 'A'}
                    </button>
                    {showAvatarMenu && (
                        <div className="admin-avatar-menu">
                            <p className="admin-avatar-menu-email">
                                {user?.email || 'Admin'}
                            </p>
                            <p className="admin-avatar-menu-id">
                                ID: {user?.id || '-'}
                            </p>
                            <button
                                type="button"
                                className="admin-avatar-menu-logout"
                                onClick={onLogout}
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}

export default AdminHeader;
