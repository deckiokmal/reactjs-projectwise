// layouts/AuthLayout.jsx
import React from 'react';

const AuthLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {children}
            </div>
        </div>
    );
};

export default AuthLayout;