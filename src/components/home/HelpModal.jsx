import React from 'react';

function HelpModal({ isOpen, onClose }) {
    return (
        <div className={`modal ${isOpen ? 'show' : ''}`} id="helpModal">
            <div className="modal-box" style={{ maxWidth: '600px', maxHeight: '80vh', overflowY: 'auto' }}>
                <h4 style={{ marginBottom: '20px', color: '#2D6A4F' }}>📚 Panduan ReqIt</h4>
                <div style={{ textAlign: 'left', lineHeight: '1.6' }}>
                    <h5 style={{ color: '#2D6A4F', marginBottom: '10px' }}>🍽️ Melihat Menu MBG Hari Ini</h5>
                    <p style={{ marginBottom: '15px', fontSize: '14px' }}>
                        Gulir ke bawah halaman utama dan lihat bagian "MENU HARI INI".
                        Di sana kamu bisa lihat gambar dan deskripsi makanan yang disediakan hari ini.
                    </p>

                    <h5 style={{ color: '#2D6A4F', marginBottom: '10px' }}>📝 Mengirim Request Makanan</h5>
                    <p style={{ marginBottom: '15px', fontSize: '14px' }}>
                        Di bagian "REQUEST", tulis nama makanan yang kamu inginkan.
                        Hanya satu request per hari ya! Pastikan tulis dengan sopan dan jelas.
                    </p>

                    <h5 style={{ color: '#2D6A4F', marginBottom: '10px' }}>⭐ Memberi Rating & Saran</h5>
                    <p style={{ marginBottom: '15px', fontSize: '14px' }}>
                        Klik bintang di kartu menu untuk beri rating 1-5 bintang.
                        Kalau rating ≤3, wajib isi alasan di kolom komentar.
                        Saran bebas bisa dikirim di bagian "SARAN".
                    </p>

                    <h5 style={{ color: '#2D6A4F', marginBottom: '10px' }}>🤖 Menggunakan Chatbot Gizi</h5>
                    <p style={{ marginBottom: '15px', fontSize: '14px' }}>
                        Klik ikon chatbot di kanan bawah. Tanyakan tentang kandungan gizi,
                        manfaat makanan, atau pertanyaan seputar nutrisi MBG.
                    </p>

                    <h5 style={{ color: '#2D6A4F', marginBottom: '10px' }}>ℹ️ Tentang Data Kamu</h5>
                    <p style={{ marginBottom: '15px', fontSize: '14px' }}>
                        Data NIS, email, dan alergi kamu digunakan hanya untuk meningkatkan
                        layanan MBG. Kami jaga privasi kamu dengan aman.
                    </p>
                </div>
                <div className="modal-actions" style={{ marginTop: '20px' }}>
                    <button
                        type="button"
                        className="btn-confirm"
                        onClick={onClose}
                        style={{
                            backgroundColor: '#3F6F4E',
                            color: 'white',
                            border: 'none',
                            padding: '10px 20px',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        Tutup
                    </button>
                </div>
            </div>
        </div>
    );
}

export default HelpModal;
