import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

export default function ViewStudents() {
    const { id } = useParams();
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [domainInfo, setDomainInfo] = useState(null);

    useEffect(() => {
        loadStudents();
    }, [id]);

    const loadStudents = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await api.get(`/domains/${id}/students`);
            setStudents(response.data);
            
            // Optionally fetch domain info for better display
            const domainResponse = await api.get('/domains');
            const domain = domainResponse.data.find(d => d.domainId === parseInt(id));
            setDomainInfo(domain);
        } catch (err) {
            const message = err.response?.data?.message || err.response?.data?.error || 'Failed to load students';
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Link to="/domains" className="btn btn-secondary mb-3">← Back to Domains</Link>
            
            <div className="card shadow">
                <div className="card-header bg-primary text-white">
                    <h3 className="mb-0">
                        Students in {domainInfo ? `${domainInfo.program} (${domainInfo.batch})` : `Domain ${id}`}
                    </h3>
                </div>
                <div className="card-body">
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
                            <p className="mt-2 text-muted">Loading students...</p>
                        </div>
                    ) : students.length === 0 ? (
                        <div className="alert alert-info text-center">
                            <h5>No students found</h5>
                            <p className="mb-0">There are no students enrolled in this domain yet.</p>
                        </div>
                    ) : (
                        <>
                            <p className="text-muted mb-3">Total Students: <strong>{students.length}</strong></p>
                            <div className="table-responsive">
                                <table className="table table-hover">
                                    <thead className="table-light">
                                        <tr>
                                            <th>Roll Number</th>
                                            <th>Name</th>
                                            <th>Email</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {students.map(s => (
                                            <tr key={s.studentId}>
                                                <td>{s.rollNumber}</td>
                                                <td>{s.firstName} {s.lastName}</td>
                                                <td>{s.email}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}