import React, { useState, useEffect } from 'react'; 
import axios from 'axios';
import './ViewRequests.css';

export default function ViewRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:8080/api/requests')
      .then(response => {
        setRequests(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching requests:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading requests...</p>;
  }

  return (
    <div>
    <div className="view-requests-container">
      <h1 className='h1'>View Submitted Requests</h1>
      <table className="requests-table">
        <thead>
          <tr>
            <th>Number</th>
            <th>Name</th>
            <th>Address</th>
            <th>Contact</th>
            <th>Garbage Type</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {requests.map(request => (
            <tr key={request.id}>
              <td>{request.id}</td>
              <td>{request.name}</td>
              <td>{request.address}</td>
              <td>{request.contact}</td>
              <td>{request.garbageType}</td>
      
              <td>
                <span className={`status ${request.status?.toLowerCase() || 'unknown'}`}>
                  {request.status || 'Pending'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <footer className="home-footer">
        <p>© 2025 Green Bin. All rights reserved.</p>
        <p>Contact Us:0752351805| Email:garbagemanagement@gmail.com</p>
      <p>Follow us: 
        <a href="#">Facebook</a> | 
        <a href="#">Twitter</a> | 
        <a href="#">Instagram</a>
      </p>
    <p><a href="privacy.html">Privacy Policy</a> | <a href="terms.html">Terms & Conditions</a></p>
      </footer>
    </div>
  );
}
