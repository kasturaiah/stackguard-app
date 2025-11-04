import React, { createContext, useState, useContext } from 'react';


const AuthContext = createContext();


export const AuthProvider = ({ children }) => {
const [token, setToken] = useState(localStorage.getItem('token') || null);
const [configKey, setConfigKey] = useState(localStorage.getItem('configKey') || null);


const login = (token) => {
setToken(token);
localStorage.setItem('token', token);
};


const logout = () => {
setToken(null);
setConfigKey(null);
localStorage.clear();
};


const saveConfigKey = (key) => {
setConfigKey(key);
localStorage.setItem('configKey', key);
};


return React.createElement(
AuthContext.Provider,
{ value: { token, configKey, login, logout, saveConfigKey } },
children
);
};


export const useAuth = () => useContext(AuthContext);