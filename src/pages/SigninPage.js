import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/AuthLayout.css';


function SigninPage() {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const { login } = useAuth();
const navigate = useNavigate();


const handleSubmit = (e) => {
e.preventDefault();
const isSuccess = login(email, password);
if (isSuccess) {
navigate('/config');
} else {
alert('Invalid credentials');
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
React.createElement('img', { src: '/logo.svg', alt: 'Stackguard Logo' }),
React.createElement('span', null, 'Stackguard')
),
React.createElement('h2', { className: 'auth-title' }, 'Welcome back to Stackguard'),
React.createElement('p', { className: 'auth-subtitle' },
'Secure your codebase with advanced secret scanning security best practices'
),
React.createElement('form', { onSubmit: handleSubmit },
React.createElement('input', {
type: 'email',
placeholder: 'Enter email ID',
value: email,
onChange: (e) => setEmail(e.target.value),
required: true
}),
React.createElement('input', {
type: 'password',
placeholder: 'Enter password',
value: password,
onChange: (e) => setPassword(e.target.value),
required: true
}),
React.createElement('button', {
type: 'submit',
className: 'signin-button purple-button'
}, 'SignIn')
),
React.createElement('p', { className: 'terms-text' },
'By continuing, you agree to our ',
React.createElement('a', { href: '#' }, 'Terms of Service'),
' and ',
React.createElement('a', { href: '#' }, 'Privacy Policy')
)
)
)
);
}


export default SigninPage;