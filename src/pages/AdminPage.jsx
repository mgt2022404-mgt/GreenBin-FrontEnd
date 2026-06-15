import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminPage.css';

export default function AdminPage() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/requests');
      setRequests(response.data);
    } catch (error) {
      console.error('Error fetching requests:', error);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:8080/api/requests/${id}`, {
        status: newStatus
      });
      alert(`Request ID ${id} updated to ${newStatus}`);
      fetchRequests();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  //  Delete function
  const handleDelete = async (id) => {
    if (!window.confirm(`Request ID ${id} delete ?`)) return;
    try {
      await axios.delete(`http://localhost:8080/api/requests/${id}`);
      alert(`Request ID ${id} deleted!`);
      fetchRequests();
    } catch (error) {
      console.error('Error deleting request:', error);
      alert('Delete error!');
    }
  };

  return (
    <div>
      <div className="admin-container">
        <h1>Admin Panel - Manage Requests</h1>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Number</th>
              <th>Name</th>
              <th>Address</th>
              <th>Contact</th>
              <th>Garbage Type</th>
              <th>Status</th>
              <th>Update</th>
              {/* ✅ Delete column header */}
              <th>Delete</th>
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
                <td>{request.status || 'Pending'}</td>
                <td>
                  <select
                    value={request.status || 'Pending'}
                    onChange={(e) => handleStatusChange(request.id, e.target.value)}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Collected">Collected</option>
                  </select>
                </td>
                {/* ✅ Delete button */}
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(request.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <footer className="home-footer">
        <p>© 2025 Green Bin. All rights reserved.</p>
        <p>Contact Us: 0752351805 | Email: garbagemanagement@gmail.com</p>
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