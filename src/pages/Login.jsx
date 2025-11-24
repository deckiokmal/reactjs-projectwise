import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from "../services/api";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faLock, faSignInAlt, faRobot } from '@fortawesome/free-solid-svg-icons';

export default function Login() {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();
    const { login } = useAuth();

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.username || !formData.password) {
            setError("Please fill in all fields.");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const response = await api.post(
                '/auth/token',
                `username=${encodeURIComponent(formData.username)}&password=${encodeURIComponent(formData.password)}`,
                { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
            );

            const { access_token, token_type } = response.data;
            login(access_token, token_type, { username: formData.username });
            navigate('/dashboard');

        } catch (err) {
            if (err.response?.status === 401) {
                setError("Invalid username or password.");
            } else {
                setError("Network error. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
            
            {/* Login Card */}
            <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 px-8 py-10">

                {/* Brand */}
                <div className="text-center mb-8">
                    <div className="flex justify-center mb-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md">
                            <FontAwesomeIcon icon={faRobot} className="text-white text-xl" />
                        </div>
                    </div>
                    <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">
                        PROJECTWISE
                    </h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Sign in to your console
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Username */}
                    <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                            Username
                        </label>
                        <div className="relative">
                            <FontAwesomeIcon
                                icon={faUser}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleInputChange}
                                disabled={loading}
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                placeholder="Enter username"
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                            Password
                        </label>

                        <div className="relative">
                            {/* Icon Lock */}
                            <FontAwesomeIcon
                                icon={faLock}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            {/* Input Password */}
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                disabled={loading}
                                className="w-full pl-10 pr-12 py-3 border border-gray-300 dark:border-gray-600 
                                        rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white 
                                        focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                placeholder="Enter password"
                            />

                            {/* Eye Icon */}
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400
                                        hover:text-gray-700 dark:hover:text-gray-200 transition"
                            >
                                {showPassword ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                                        viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round"
                                            d="M13.875 18.825A10.05 10.05 0 0112 19c-5.523 0-10-4-10-7 
                                            0-1.07.457-2.103 1.313-3.074m3.237-2.697A9.958 
                                            9.958 0 0112 5c5.523 0 10 4 10 7a5.735 5.735 0 
                                            01-.29 1.688M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round"
                                            d="M3 3l18 18" />
                                    </svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                                        viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round"
                                            d="M12 5c-7 0-10 5-10 7s3 7 10 7 
                                            10-5 10-7-3-7-10-7zm0 4a3 3 0 
                                            110 6 3 3 0 010-6z" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="text-red-600 dark:text-red-400 bg-red-500/10 dark:bg-red-900/20 border border-red-500/30 rounded-lg text-sm px-4 py-3">
                            {error}
                        </div>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white py-3 px-4 rounded-xl font-medium shadow-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                        <FontAwesomeIcon icon={faSignInAlt} className="mr-2" />
                        {loading ? "Signing in..." : "Sign In"}
                    </button>
                </form>

                {/* Register */}
                <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
                    Don't have an account?
                    <a className="text-blue-600 dark:text-blue-400 font-medium hover:underline ml-1" href="/register">
                        Create account
                    </a>
                </p>
            </div>
        </div>
    );
}
