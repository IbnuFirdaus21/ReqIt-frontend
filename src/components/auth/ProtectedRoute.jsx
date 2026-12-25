import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { SESSION_EXPIRED_EVENT } from '../../services/api';

const clearSession = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
};

const ProtectedRoute = ({ children, requiredRole = 'admin', redirectTo = '/login_admin' }) => {
    const [isChecking, setIsChecking] = useState(true);
    const [isAuthorized, setIsAuthorized] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');

        if (!token || !storedUser) {
            navigate(redirectTo);
            return;
        }

        try {
            const decoded = jwtDecode(token);
            const user = JSON.parse(storedUser);
            const isExpired = typeof decoded?.exp === 'number' && decoded.exp * 1000 <= Date.now();
            const role = decoded?.role || user?.role;

            if (isExpired || role !== requiredRole) {
                clearSession();
                navigate(redirectTo);
                return;
            }

            setIsAuthorized(true);
            setIsChecking(false);
        } catch {
            clearSession();
            navigate(redirectTo);
        }
    }, [navigate, requiredRole, redirectTo]);

    useEffect(() => {
        const handleExpired = () => navigate(redirectTo);
        window.addEventListener(SESSION_EXPIRED_EVENT, handleExpired);
        return () => window.removeEventListener(SESSION_EXPIRED_EVENT, handleExpired);
    }, [navigate, redirectTo]);

    if (isChecking) return null;
    return isAuthorized ? children : null;
};

export default ProtectedRoute;
