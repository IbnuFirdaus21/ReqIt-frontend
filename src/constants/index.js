// Garis miring di akhir dibuang. Tanpa ini alamatnya jadi //api, lalu di-redirect dan diblokir browser.
export const API_BASE_URL = (process.env.REACT_APP_API_URL || 'http://localhost:8800').replace(/\/+$/, '');
