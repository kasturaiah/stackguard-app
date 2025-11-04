import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SigninPage from './pages/SigninPage';
import SignupPage from './pages/SignupPage';
import ConfigPage from './pages/ConfigPage';
import DashboardPage from './pages/DashboardPage';
import ProtectedRoute from './components/ProtectedRoute';


function App() {
return React.createElement(
Router,
null,
React.createElement(
Routes,
null,
React.createElement(Route, { path: '/', element: React.createElement(Navigate, { to: '/signup' }) }),
React.createElement(Route, { path: '/signin', element: React.createElement(SigninPage, null) }),
React.createElement(Route, { path: '/signup', element: React.createElement(SignupPage, null) }),
React.createElement(Route, {
path: '/config',
element: React.createElement(ProtectedRoute, { requireConfig: false }, React.createElement(ConfigPage, null))
}),
React.createElement(Route, {
path: '/dashboard',
element: React.createElement(ProtectedRoute, { requireConfig: true }, React.createElement(DashboardPage, null))
})
)
);
}


export default App;