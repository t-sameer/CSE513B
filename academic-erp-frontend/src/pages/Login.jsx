import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import './Login.css'; // Import the new CSS file

// A simple SVG for the logo
const ErpLogo = () => (
    <svg className="logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5-10-5-10 5zM12 14.47l-8-4V15l8 4 8-4v-4.53l-8 4z" />
    </svg>
);

// Google Icon SVG
const GoogleIcon = () => (
    <svg className="google-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
        <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/>
        <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/>
        <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.223 0-9.657-3.34-11.303-8h-8.05C6.963 35.308 14.731 44 24 44z"/>
        <path fill="#1976D2" d="M43.611 20.083H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C44.434 36.338 48 30.692 48 24c0-1.341-.138-2.65-.389-3.917z"/>
    </svg>
);

export default function Login({ setUser }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    useEffect(() => {
        const err = searchParams.get('error');
        if (err === 'invalid_user') {
            setError('Invalid user. Please use an authorized email.');
        } else if (err === 'auth_failed') {
            setError('Authentication failed. Please try again.');
        }
    }, [searchParams]);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await api.post('/auth/login', { email, password });
            setUser(response.data);
            navigate('/domains');
        } catch (err) {
            setError('Invalid credentials. Please try again.');
        }
    };

    const handleGoogleLogin = () => {
        window.location.href = 'http://localhost:8080/api/auth/oauth/login';
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="logo-container">
                    <ErpLogo />
                </div>
                <h1 className="login-title">Welcome to ERP</h1>
                
                {error && <div className="alert alert-danger">{error}</div>}
                
                <form onSubmit={handleLogin} className="login-form">
                    <div className="form-group">
                        <input 
                            type="email" 
                            className="form-control"
                            placeholder="Email"
                            value={email} 
                            onChange={e => setEmail(e.target.value)} 
                            required
                        />
                    </div>
                    <div className="form-group">
                        <input 
                            type="password" 
                            className="form-control" 
                            placeholder="Password" 
                            value={password} 
                            onChange={e => setPassword(e.target.value)} 
                            required
                        />
                    </div>
                    <button type="submit" className="btn-login">Log in</button>
                </form>

                <div className="separator">OR</div>

                <button onClick={handleGoogleLogin} className="btn-google">
                    <GoogleIcon />
                    Continue with Google
                </button>
            </div>
        </div>
    );
}