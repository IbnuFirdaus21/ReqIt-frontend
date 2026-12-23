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

const Admin = () => {
    const { user, logout } = useAuth();

    const [activePage, setActivePage] = useState('page-home');
    const [activeTab, setActiveTab] = useState('penilaian');
    const [chartData, setChartData] = useState([]);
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
                const [chart, ratings, feedbacks, allergy] = await Promise.all([
                    fetchRequestsSummary(),
                    fetchRatings(),
                    fetchFeedbacks(),
                    fetchAllergySummary()
                ]);
                setChartData(chart);
                setRatingData(ratings);
                setSuggestionData(feedbacks);
                setAllergySummary(allergy);
            } catch (err) {
                console.error('Gagal memuat data admin:', err);
            }
        };
        loadData();
    }, []);

    const showPage = (pageId) => {
        setActivePage(pageId);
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
                <AdminHeader user={user} onLogout={() => logout('/login_admin')} />

                <RequestChartPanel
                    isActive={activePage === 'page-home'}
                    chartData={chartData}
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
                />
                <AllergySummaryPanel
                    isActive={activePage === 'page-allergies'}
                    allergySummary={allergySummary}
                />
            </div>

            <AdminBottomNav activePage={activePage} onSelectPage={showPage} />
        </div>
    );
};

export default Admin;
