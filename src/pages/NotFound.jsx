import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <main className="not-found">
            <h1>Halaman tidak ditemukan</h1>
            <p>Alamatnya mungkin salah ketik atau halamannya sudah dipindah.</p>
            <Link to="/" className="btn-hero">Kembali ke Beranda</Link>
        </main>
    );
}

export default NotFound;
