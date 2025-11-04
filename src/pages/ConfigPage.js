import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/AuthLayout.css';
function ConfigPage() {
const [generatedKey, setGeneratedKey] = useState('');
const [inputKey, setInputKey] = useState('');
const [error, setError] = useState('');
const navigate = useNavigate();
const { saveConfigKey } = useAuth();


useEffect(() => {
const keyLength = Math.floor(Math.random() * 901) + 100;
const key = Array.from({ length: keyLength }, () => Math.random().toString(36)[2]).join('');
setGeneratedKey(key);
}, []);


const handleSubmit = (e) => {
e.preventDefault();
if (inputKey === generatedKey) {
saveConfigKey(generatedKey);
navigate('/dashboard');
} else {
setError('Key does not match');
}
};


return React.createElement(
'div',
{ className: 'auth-container' },
React.createElement('div', { className: 'auth-left' }),
React.createElement(
'div',
{ className: 'auth-right' },
React.createElement(
'div',
{ className: 'auth-card' },
React.createElement('div', { className: 'logo' },
React.createElement('img', { src: '/logo.svg', alt: 'Logo' }),
React.createElement('span', null, 'StackGuard')
),
React.createElement('h2', { className: 'auth-title' }, 'Configuration'),
React.createElement('p', { className: 'auth-subtitle' }, 'Copy the key and enter it to proceed'),
React.createElement('form', { onSubmit: handleSubmit },
React.createElement('label', null, 'Generated Key'),
React.createElement('textarea', {
value: generatedKey,
readOnly: true,
rows: 4,
style: { width: '100%', marginBottom: '1rem' }
}),
React.createElement('label', null, 'Enter the Key'),
React.createElement('input', {
value: inputKey,
onChange: (e) => setInputKey(e.target.value),
required: true
}),
error && React.createElement('p', { className: 'error-text' }, error),
React.createElement('button', { type: 'submit' }, 'Submit')
)
)
)
);
}


export default ConfigPage;