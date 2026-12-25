import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import {
    fetchRequestsSummary,
    fetchRatings,
    fetchFeedbacks,
    fetchAllergySummary
} from '../services/api';
import AdminSidebar from '../components/admin/AdminSidebar';
import AdminHeader from '../components/admin/AdminHeader';
import AdminBottomNav from '../components/admin/AdminBottomNav';
import RequestChartPanel from '../components/admin/RequestChartPanel';
import MenuUpdatePanel from '../components/admin/MenuUpdatePanel';
import MessagesPanel from '../components/admin/MessagesPanel';
import AllergySummaryPanel from '../components/admin/AllergySummaryPanel';
import './Admin.css';

const SEARCHABLE_PAGES = ['page-penilaian', 'page-saran-list', 'page-allergies'];

const Admin = () => {
    const { user, logout } = useAuth();

    const [activePage, setActivePage] = useState('page-home');
    const [activeTab, setActiveTab] = useState('penilaian');
    const [chartData, setChartData] = useState([]);
    const [chartRange, setChartRange] = useState('today');
    const [searchQuery, setSearchQuery] = useState('');
    const [loadError, setLoadError] = useState('');
    const [ratingData, setRatingData] = useState([]);
    const [suggestionData, setSuggestionData] = useState([]);
    const [allergySummary, setAllergySummary] = useState({
        totalAllergyStudents: 0,
        allergyStats: [],
        allergyUsers: []
    });

    useEffect(() => {
        const loadData = async () => {
            try {
                const [ratings, feedbacks, allergy] = await Promise.all([
                    fetchRatings(),
                    fetchFeedbacks(),
                    fetchAllergySummary()
                ]);
                setRatingData(ratings);
                setSuggestionData(feedbacks);
                setAllergySummary(allergy);
            } catch (err) {
                console.error('Gagal memuat data admin:', err);
                setLoadError(err.message);
            }
        };
        loadData();
    }, []);

    useEffect(() => {
        // Abaikan jawaban lama jika periode sudah diganti lagi
        let isCurrent = true;
        fetchRequestsSummary(chartRange)
            .then(data => { if (isCurrent) setChartData(data); })
            .catch(err => {
                console.error('Gagal memuat grafik:', err);
                if (isCurrent) setLoadError(err.message);
            });
        return () => { isCurrent = false; };
    }, [chartRange]);

    const showPage = (pageId) => {
        setActivePage(pageId);
        setSearchQuery('');
        if (pageId === 'page-penilaian') {
            setActiveTab('penilaian');
        } else if (pageId === 'page-saran-list') {
            setActiveTab('saran');
        }
    };

    return (
        <div className="admin-dashboard">
            <AdminSidebar activePage={activePage} onSelectPage={showPage} />

            <div className="main-wrapper">
                <AdminHeader
                    user={user}
                    onLogout={() => logout('/login_admin')}
                    showSearch={SEARCHABLE_PAGES.includes(activePage)}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                />
                {loadError && <p className="admin-load-error" role="alert">{loadError}</p>}

                <RequestChartPanel
                    isActive={activePage === 'page-home'}
                    chartData={chartData}
                    range={chartRange}
                    onRangeChange={setChartRange}
                />
                <MenuUpdatePanel
                    isActive={activePage === 'page-update'}
                />
                <MessagesPanel
                    isActive={activePage === 'page-penilaian' || activePage === 'page-saran-list'}
                    activeTab={activeTab}
                    onSelectPage={showPage}
                    ratingData={ratingData}
                    suggestionData={suggestionData}
                    searchQuery={searchQuery}
                />
                <AllergySummaryPanel
                    isActive={activePage === 'page-allergies'}
                    allergySummary={allergySummary}
                    searchQuery={searchQuery}
                />
            </div>

            <AdminBottomNav activePage={activePage} onSelectPage={showPage} />
        </div>
    );
};

export default Admin;
