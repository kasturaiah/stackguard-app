import React from 'react';
import { useAuth } from '../context/AuthContext';


function DashboardPage() {
const { logout } = useAuth();
return React.createElement(
'div',
{ style: { padding: '2rem' } },
React.createElement('h1', null, 'Dashboard Page'),
React.createElement('p', null, 'Welcome to the protected dashboard.'),
React.createElement('button', { onClick: logout }, 'Sign Out')
);
}


export default DashboardPage;