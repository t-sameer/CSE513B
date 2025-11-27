import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

export default function DomainList() {
    const [domains, setDomains] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => { loadDomains(); }, []);
    
    const loadDomains = async () => {
        setLoading(true);
        setError('');
        try { 
            const response = await api.get('/domains');
            setDomains(response.data); 
        } catch (err) {
            const message = err.response?.data?.message || err.response?.data?.error || 'Failed to load domains';
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>Domains</h2>
                <Link to="/domains/add" className="btn btn-success">
                    + Add Domain
                </Link>
            </div>

            {error && (
                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    {error}
                    <button type="button" className="btn-close" onClick={() => setError('')}></button>
                </div>
            )}

            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-2 text-muted">Loading domains...</p>
                </div>
            ) : domains.length === 0 ? (
                <div className="alert alert-info text-center">
                    <h5>No domains found</h5>
                    <p className="mb-0">Click "Add Domain" to create your first domain.</p>
                </div>
            ) : (
                <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                    {domains.map(d => (
                        <div key={d.domainId} className="col">
                            <div className="card h-100 shadow-sm">
                                <div className="card-header">
                                    <h5 className="card-title mb-0">{d.program}</h5>
                                </div>
                                <div className="card-body">
                                    <p className="card-text"><strong>Batch:</strong> {d.batch}</p>
                                    <p className="card-text"><strong>Capacity:</strong> {d.capacity}</p>
                                    <p className="card-text"><strong>Qualification:</strong> {d.qualification}</p>
                                </div>
                                <div className="card-footer bg-transparent border-top-0">
                                    <Link to={`/domains/edit/${d.domainId}`} className="btn btn-sm btn-outline-primary me-2">
                                        <i className="bi bi-pencil-square me-1"></i> Edit
                                    </Link>
                                    <Link to={`/domains/${d.domainId}/students`} className="btn btn-sm btn-outline-secondary">
                                        <i className="bi bi-people-fill me-1"></i> View Students
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}