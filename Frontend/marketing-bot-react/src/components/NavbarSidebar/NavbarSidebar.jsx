// components/NavbarSidebar.jsx
import React, { useContext, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext, AuthProvider } from '../../services/AuthContext';
import logo from "../../assets/imgs/logo/logo.png";

const NavbarSidebar = ({ children }) => {
    const { user, logout } = useContext(AuthContext);
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const toggleDropdown = () => {
        setDropdownOpen(!dropdownOpen);
    };

    const handleMouseEnter = () => {
        setDropdownOpen(true);
    };

    const handleMouseLeave = () => {
        setDropdownOpen(false);
    };

    // Determine which sidebar content to show based on current route
    const getSidebarContent = () => {
        if (location.pathname.startsWith('/company/')) {
            return <CompanySidebar />;
        }
        return <DashboardSidebar />;
    };

    return (
        <div className="page-layout">
            {/* Top Navigation Bar */}
            <nav className="top-nav">
                <div className="nav-container">
                    <div className="nav-left">
                        <button className="sidebar-toggle" onClick={toggleSidebar}>
                            <i className="fas fa-bars"></i>
                        </button>
                        <Link to="/" className="logo">
                            <img src={logo} alt="Chahbander" className="logo-img" />
                        </Link>
                    </div>
                    <div className="nav-right">
                        <Link to="/Company_form" className="btn-primary" style={{display: 'none'}}>
                            <i className="fas fa-plus"></i> Add New Service
                        </Link>
                     
                       <div className="user-menu" 
                            onMouseEnter={handleMouseEnter} 
                            onMouseLeave={handleMouseLeave}
                        >
                            <div className="user-avatar" 
                                title={user?.full_name}
                                onClick={toggleDropdown}
                            >
                                {user?.full_name?.[0]?.toUpperCase()}
                            </div>
                            <div className={`dropdown-menu ${dropdownOpen ? 'show' : ''}`}>
                                <Link to="/home" className="dropdown-item">
                                    <i className="fas fa-user"></i> {user?.full_name}
                                </Link>
                                <Link to="/user_settings" className="dropdown-item">
                                    <i className="fas fa-cog"></i> User Settings
                                </Link>
                                <a href="#logout" className="dropdown-item logout" onClick={handleLogout}>
                                    <i className="fas fa-sign-out-alt"></i> Logout
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Sidebar */}
            <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
                {getSidebarContent()}
            </aside>

            {/* Main Content */}
            <main className="main-content">
                {children}
            </main>
        </div>
    );
};

// Dashboard Sidebar Component
const DashboardSidebar = () => {
    const { homeData } = useContext(AuthContext); // You might need to pass this as prop or get from context

    return (
        <ul className="sidebar-menu">
            <li><Link to="/home" className="nav-link active"><i className="fas fa-chart-line"></i> Dashboard</Link></li>
            
            {/* You might need to pass homeData as prop or fetch it in the parent */}
            {/* For now, I'll keep it simple - you can adjust based on your data flow */}
            <li><Link to="/company" className="nav-link"><i className="fas fa-building"></i> Company</Link></li>
            <li><Link to="/strategies" className="nav-link"><i className="fas fa-lightbulb"></i> Generated Strategies</Link></li>
            <li><Link to="/user_settings" className="nav-link"><i className="fas fa-cog"></i> User Settings</Link></li>
            <li><a href="#logout" className="nav-link-logout" onClick={() => {/* handle logout */}}><i className="fas fa-sign-out-alt"></i> Logout</a></li>
        </ul>
    );
};

// Company Sidebar Component
const CompanySidebar = () => {
    const location = useLocation();
    const companyId = location.pathname.split('/')[2]; // Extract company ID from URL

    return (
        <ul className="sidebar-menu">
            <li><Link to="/home" className="nav-link"><i className="fas fa-home"></i> Home</Link></li>
            <li><a href="#company-profile" className="nav-link active"><i className="fas fa-building"></i> Company Profile</a></li>
            <li><Link to={`/edit_company/${companyId}`} className="nav-link"><i className="fas fa-edit"></i> Edit Profile</Link></li>
            <li><a href="#strategies" className="nav-link"><i className="fas fa-lightbulb"></i> Generated Strategy</a></li>
            <li><Link to="/user_settings" className="nav-link"><i className="fas fa-cog"></i> User Settings</Link></li>
            <li><Link to="/logout" className="nav-link-logout"><i className="fas fa-sign-out-alt"></i> Logout</Link></li>
        </ul>
    );
};

export default NavbarSidebar;