// components/Topbar.jsx
import { useState, useEffect } from 'react';
import { useSearch } from "../contexts/SearchContext";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
    faBell, 
    faSearch, 
    faSignOutAlt, 
    faSun, 
    faMoon,
    faBolt
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../contexts/AuthContext';

const Topbar = () => {
    const { user, logout } = useAuth();
    const { searchQuery, setSearchQuery } = useSearch();
    const [darkMode, setDarkMode] = useState(false);
    const [isSearchFocused, setIsSearchFocused] = useState(false);

    useEffect(() => {
        // Check system preference or stored preference
        const isDark = localStorage.getItem('darkMode') === 'true' || 
                      window.matchMedia('(prefers-color-scheme: dark)').matches;
        setDarkMode(isDark);
        document.documentElement.classList.toggle('dark', isDark);
    }, []);

    const toggleDarkMode = () => {
        const newDarkMode = !darkMode;
        setDarkMode(newDarkMode);
        localStorage.setItem('darkMode', newDarkMode.toString());
        document.documentElement.classList.toggle('dark', newDarkMode);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        console.log("Searching:", searchQuery);
    };

    const handleLogout = () => {
        logout();
    };

    return (
        <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 px-6 py-4 shadow-sm relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-purple-600/5"></div>
            
            <div className="flex items-center justify-between relative z-10">
                {/* Left Section - Search */}
                <div className="flex items-center space-x-6 flex-1">
                    {/* Search Bar */}
                    <div className="flex-1 max-w-lg">
                        <div className={`relative transition-all duration-300 ${isSearchFocused ? 'scale-105' : ''}`}>
                            <form onSubmit={ handleSearch }>
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    className="w-full pl-12 pr-4 py-3 bg-white/50 dark:bg-gray-800/50 border border-gray-300/50 dark:border-gray-600/50 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 dark:focus:ring-blue-400/20 backdrop-blur-sm transition-all duration-300 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white"
                                    onFocus={() => setIsSearchFocused(true)}
                                    onBlur={() => setIsSearchFocused(false)}
                                    value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            <FontAwesomeIcon 
                                icon={faSearch} 
                                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 text-lg"
                                />
                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                    <button type="submit" className="search-button">
                                <kbd className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-500 dark:text-gray-400">
                                    ⌘K
                                </kbd>
                        
                    </button>
                            </div>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Right Section */}
                <div className="flex items-center space-x-4 ml-2">
                    {/* Dark Mode Toggle */}
                    <button
                        onClick={toggleDarkMode}
                        className="relative w-14 h-8 bg-gradient-to-r from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700 rounded-full p-1 transition-all duration-500 hover:scale-110 hover:shadow-lg"
                    >
                        <div className={`absolute top-1 w-6 h-6 bg-white dark:bg-yellow-300 rounded-full shadow-lg transform transition-transform duration-500 ${
                            darkMode ? 'translate-x-6' : 'translate-x-0'
                        }`}>
                            <FontAwesomeIcon 
                                icon={darkMode ? faSun : faMoon} 
                                className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xs ${
                                    darkMode ? 'text-yellow-600' : 'text-gray-600'
                                }`}
                            />
                        </div>
                    </button>

                    {/* Notifications */}
                    <button className="relative group p-3 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-300/50 dark:border-gray-600/50 hover:border-blue-500/50 dark:hover:border-blue-400/50 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                        <FontAwesomeIcon 
                            icon={faBell} 
                            className="text-xl text-gray-600 dark:text-gray-400 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors" 
                        />
                        <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center shadow-lg animate-pulse">
                            3
                        </span>
                        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-blue-500 group-hover:w-4 transition-all duration-300"></div>
                    </button>

                    {/* User Profile */}
                    <div className="flex items-center space-x-3 group">
                        <div className="relative">
                            <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                                    <span className="text-white font-bold text-sm">
                                        {user?.username?.charAt(0).toUpperCase() || 'U'}
                                    </span>
                                </div>
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white dark:border-gray-900 shadow-lg"></div>
                        </div>
                        
                        <div className="hidden lg:block">
                            <div className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                                {user?.username || 'Quantum User'}
                            </div>
                            <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                                <FontAwesomeIcon icon={faBolt} className="text-yellow-500" />
                                <span>Admin Level</span>
                            </div>
                        </div>

                        {/* Logout Button */}
                        <button 
                            onClick={handleLogout}
                            className="p-3 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-2xl hover:shadow-xl transform hover:scale-105 transition-all duration-300 group hover:from-red-600 hover:to-pink-700"
                            title="Quantum Logout"
                        >
                            <FontAwesomeIcon icon={faSignOutAlt} className="text-sm" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Animated Border Bottom */}
            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
        </div>
    );
};

export default Topbar;