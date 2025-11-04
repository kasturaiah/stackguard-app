import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';


function ProtectedRoute({ children, requireConfig }) {
const { token, configKey } = useAuth();


if (!token) return React.createElement(Navigate, { to: '/signin' });
if (requireConfig && !configKey) return React.createElement(Navigate, { to: '/config' });


return children;
}


export default ProtectedRoute;