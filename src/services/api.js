import { API_BASE_URL } from '../constants';

const buildAuthHeaders = (extraHeaders = {}) => {
    const token = localStorage.getItem('token');
    return token
        ? { ...extraHeaders, Authorization: `Bearer ${token}` }
        : extraHeaders;
};

// Dikirim saat server menolak token, supaya halaman ikut keluar dari akun
export const SESSION_EXPIRED_EVENT = 'reqit:session-expired';

const request = async (endpoint, options = {}) => {
    let response;
    try {
        response = await fetch(`${API_BASE_URL}${endpoint}`, options);
    } catch {
        throw new Error('Tidak bisa terhubung ke server. Cek koneksi internet kamu, lalu coba lagi.');
    }
    const data = await response.json().catch(() => ({}));

    if (response.status === 401 && endpoint !== '/api/auth/login') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
        throw new Error('Sesi kamu sudah habis. Silakan login lagi.');
    }

    if (!response.ok) {
        throw new Error(data.error || 'Permintaan gagal. Silakan coba lagi.');
    }
    return data;
};

const post = (endpoint, body, isFormData = false) => {
    const headers = isFormData
        ? buildAuthHeaders()
        : buildAuthHeaders({ 'Content-Type': 'application/json' });

    return request(endpoint, {
        method: 'POST',
        headers,
        body: isFormData ? body : JSON.stringify(body)
    });
};

const get = (endpoint) =>
    request(endpoint, {
        headers: buildAuthHeaders()
    });

// Auth
export const loginUser = (email, password) =>
    post('/api/auth/login', { email, password });

export const registerUser = ({ email, nis, password, hasAllergy, allergyType, allergiesDetails }) =>
    post('/api/auth/register', { email, nis, password, hasAllergy, allergyType, allergiesDetails });

export const requestPasswordReset = (email) =>
    post('/api/auth/forgot-password', { email });

export const resetPassword = (token, password) =>
    post('/api/auth/reset-password', { token, password });

// Menu
export const fetchTodayMenu = () =>
    get('/api/menus/today');

export const uploadMenu = (formData) =>
    post('/api/menus', formData, true);

// Request
export const sendRequest = (userId, menuName) =>
    post('/api/requests', { userId, menuName });

// range: 'today' | 'week' | 'month' | 'all'
export const fetchRequestsSummary = (range = 'today') =>
    get(`/api/requests/summary?range=${range}`);

// Rating
export const sendRating = (userId, menuId, rating, comment) =>
    post('/api/ratings', { userId, menuId, rating, comment });

export const fetchRatings = () =>
    get('/api/ratings');

// Feedback
export const sendFeedback = (userId, message) =>
    post('/api/feedbacks', { userId, message });

export const fetchFeedbacks = () =>
    get('/api/feedbacks');

// Allergy
export const fetchAllergySummary = () =>
    get('/api/allergies/summary');

// Chatbot
export const sendChatMessage = (userInput) =>
    post('/api/chatbot', { userInput });
