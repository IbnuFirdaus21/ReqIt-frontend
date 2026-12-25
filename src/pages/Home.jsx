import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { fetchTodayMenu } from '../services/api';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import LoginRequiredModal from '../components/auth/LoginRequiredModal';
import HeroSection from '../components/home/HeroSection';
import AboutSection from '../components/home/AboutSection';
import TodayMenuSection from '../components/home/TodayMenuSection';
import MenuRequestSection from '../components/home/MenuRequestSection';
import FeedbackSection from '../components/home/FeedbackSection';
import RatingModal from '../components/home/RatingModal';
import HelpModal from '../components/home/HelpModal';
import ChatbotWidget from '../components/home/ChatbotWidget';

function Home() {
    const { isLoggedIn, user, logout } = useAuth();
    const [todayMenu, setTodayMenu] = useState(null);
    const [menuLoadError, setMenuLoadError] = useState(false);
    const [ratingTargetMenu, setRatingTargetMenu] = useState({ id: null, name: '' });
    const [showRatingModal, setShowRatingModal] = useState(false);
    const [showHelpModal, setShowHelpModal] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);

    useEffect(() => {
        const loadMenu = async () => {
            try {
                const data = await fetchTodayMenu();
                setTodayMenu(data);
                if (data) {
                    setRatingTargetMenu({ id: data.id, name: data.name });
                }
            } catch (err) {
                console.error('Gagal memuat menu:', err);
                setMenuLoadError(true);
            }
        };
        loadMenu();
    }, []);

    const requireAuth = () => {
        if (!isLoggedIn) setShowLoginModal(true);
    };

    const handleOpenRating = (menuIdOrName, menuName) => {
        if (!isLoggedIn) {
            setShowLoginModal(true);
            return;
        }
        const resolvedMenu = menuName
            ? { id: menuIdOrName, name: menuName }
            : { id: null, name: menuIdOrName };
        setRatingTargetMenu(resolvedMenu);
        setShowRatingModal(true);
    };

    const handleCloseRating = () => {
        setShowRatingModal(false);
    };

    return (
        <div>
            <Navbar isLoggedIn={isLoggedIn} onLogout={() => logout('/')} />
            <HeroSection />
            <AboutSection />
            <TodayMenuSection todayMenu={todayMenu} hasLoadError={menuLoadError} onOpenRating={handleOpenRating} />
            <MenuRequestSection isLoggedIn={isLoggedIn} user={user} onRequireAuth={requireAuth} />
            <FeedbackSection isLoggedIn={isLoggedIn} user={user} onRequireAuth={requireAuth} />
            <Footer onOpenHelp={() => setShowHelpModal(true)} />

            <RatingModal
                isOpen={showRatingModal}
                menu={ratingTargetMenu}
                user={user}
                isLoggedIn={isLoggedIn}
                onClose={handleCloseRating}
                onRequireAuth={() => setShowLoginModal(true)}
            />
            <HelpModal isOpen={showHelpModal} onClose={() => setShowHelpModal(false)} />
            <ChatbotWidget />
            <LoginRequiredModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
        </div>
    );
}

export default Home;
