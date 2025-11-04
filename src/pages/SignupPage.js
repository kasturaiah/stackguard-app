// SignupPage.js (JS format, matching exact Figma layout)
import React, { useState } from 'react';
import '../styles/AuthLayout.css';

function SignupPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    console.log('User signed up:', formData);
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
        React.createElement('h2', { className: 'auth-title' }, 'Welcome to Stackguard'),
        React.createElement('p', { className: 'auth-subtitle' },
          'Secure your codebase with advanced secret scanning security best practices'
        ),
        React.createElement('form', { onSubmit: handleSubmit },
          React.createElement('div', { className: 'name-row' },
            React.createElement('input', {
              type: 'text',
              name: 'firstName',
              placeholder: 'Enter first name',
              value: formData.firstName,
              onChange: handleChange,
              required: true
            }),
            React.createElement('input', {
              type: 'text',
              name: 'lastName',
              placeholder: 'Enter last name',
              value: formData.lastName,
              onChange: handleChange,
              required: true
            })
          ),
          React.createElement('input', {
            type: 'email',
            name: 'email',
            placeholder: 'Enter email ID',
            value: formData.email,
            onChange: handleChange,
            required: true
          }),
          React.createElement('input', {
            type: 'password',
            name: 'password',
            placeholder: 'Enter password',
            value: formData.password,
            onChange: handleChange,
            required: true
          }),
          React.createElement('input', {
            type: 'password',
            name: 'confirmPassword',
            placeholder: 'Confirm password',
            value: formData.confirmPassword,
            onChange: handleChange,
            required: true
          }),
          React.createElement('button', { type: 'submit', className: 'signup-button' }, 'Create account')
        ),
        React.createElement('p', { className: 'terms-text' },
          'By continuing, you agree to our ',
          React.createElement('a', { href: '#' }, 'Terms of Service'),
          ' and ',
          React.createElement('a', { href: '#' }, 'Privacy Policy')
        ),
        React.createElement('p', { className: 'login-link' },
          'Already have an account? ',
          React.createElement('a', { href: '/signin' }, 'Sign in')
        )
      )
    )
  );
}

export default SignupPage;