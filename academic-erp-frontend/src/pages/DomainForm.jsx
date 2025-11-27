import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../services/api';

export default function DomainForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [domain, setDomain] = useState({ program: '', batch: '', capacity: 0, qualification: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [loadError, setLoadError] = useState('');

    useEffect(() => {
        if (id) {
            setLoading(true);
            api.get('/domains')
                .then(res => {
                    const found = res.data.find(d => d.domainId === parseInt(id));
                    if (found) {
                        setDomain(found);
                    } else {
                        setLoadError('Domain not found');
                    }
                })
                .catch(err => {
                    setLoadError('Failed to load domain data');
                })
                .finally(() => setLoading(false));
        }
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        
        try {
            if (id) {
                await api.put(`/domains/${id}`, domain);
            } else {
                await api.post('/domains', domain);
            }
            navigate('/domains');
        } catch (err) {
            const message = err.response?.data?.message || err.response?.data?.error || 'Failed to save domain';
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    if (loadError) {
        return (
            <div>
                <Link to="/domains" className="btn btn-secondary mb-3">← Back to Domains</Link>
                <div className="alert alert-danger">{loadError}</div>
            </div>
        );
    }

    return (
        <div>
            <Link to="/domains" className="btn btn-secondary mb-3">← Back to Domains</Link>
            <div className="card p-4 shadow">
                <h3 className="mb-3">{id ? 'Edit' : 'Add'} Domain</h3>
                
                {error && <div className="alert alert-danger">{error}</div>}
                
                <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                        <div className="col-md-6">
                            <div className="form-floating">
                                <input 
                                    className="form-control" 
                                    id="program"
                                    value={domain.program} 
                                    onChange={e => setDomain({...domain, program: e.target.value})} 
                                    required 
                                    disabled={loading}
                                    placeholder="Program"
                                />
                                <label htmlFor="program">Program</label>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-floating">
                                <input 
                                    className="form-control" 
                                    id="batch"
                                    value={domain.batch} 
                                    onChange={e => setDomain({...domain, batch: e.target.value})} 
                                    required 
                                    disabled={loading}
                                    placeholder="Batch"
                                />
                                <label htmlFor="batch">Batch</label>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-floating">
                                <input 
                                    type="number" 
                                    className="form-control" 
                                    id="capacity"
                                    value={domain.capacity} 
                                    onChange={e => setDomain({...domain, capacity: e.target.value})} 
                                    required 
                                    disabled={loading}
                                    placeholder="Capacity"
                                />
                                <label htmlFor="capacity">Capacity</label>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-floating">
                                <input 
                                    className="form-control" 
                                    id="qualification"
                                    value={domain.qualification} 
                                    onChange={e => setDomain({ ...domain, qualification: e.target.value })} 
                                    disabled={loading}
                                    placeholder="Qualification"
                                />
                                <label htmlFor="qualification">Qualification</label>
                            </div>
                        </div>
                    </div>
                    <div className="d-flex gap-2 mt-4">
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                    Saving...
                                </>
                            ) : 'Save Changes'}
                        </button>
                        <Link to="/domains" className="btn btn-outline-secondary">Cancel</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}