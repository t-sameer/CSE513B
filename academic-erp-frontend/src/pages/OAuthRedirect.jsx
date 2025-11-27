import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export default function OAuthRedirect({ setUser }) {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    useEffect(() => {
        const firstName = searchParams.get('firstName');
        const error = searchParams.get('error');

        if (error === 'invalid_user') {
            navigate('/login?error=invalid_user');
        } else {
            if (firstName) {
                setUser({ firstName });
            }
            navigate('/domains');
        }
    }, [searchParams, navigate, setUser]);

    return (
        <div className="text-center mt-5">
            <div className="spinner-border text-primary" role="status"></div>
            <p className="mt-2">Authenticating...</p>
        </div>
    );
}