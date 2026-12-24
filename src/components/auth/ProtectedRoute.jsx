import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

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

    if (isChecking) return null;
    return isAuthorized ? children : null;
};

export default ProtectedRoute;
