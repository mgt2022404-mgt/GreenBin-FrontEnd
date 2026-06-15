import React, { useState } from 'react';
import './SubmitRequest.css';

export default function SubmitRequest() {
  // all form state variables
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [wasteType, setWasteType] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const requestData = {
  name,
  address,
  contact: contactNumber,     //  change key name
  garbageType: wasteType,     //  change key name
};


    try {
      const response = await fetch('http://localhost:8080/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestData),
      });

      if (response.ok) {
        alert('Request submitted successfully!');
        //  Reset form fields
        setName('');
        setAddress('');
        setContactNumber('');
        setWasteType('');
      } else {
        alert('Failed to submit request.');
      }
    } catch (error) {
      console.error('Error submitting request:', error);
      alert('An error occurred.');
    }
  };

  return (
    <div>
    <div className='submit-container'>
    <div className="submit-request-container">
      <h1 className='hSub'> Garbage Collection Request
        <p className='p1'>Please fill out the form below to request garbage collection.</p>
      </h1>
      
      <form className="request-form" onSubmit={handleSubmit}>
        <label>
          Full Name:
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>

        <label>
          Address & Date:
          <textarea
            placeholder="Your Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          ></textarea>
        </label>

        <label>
          Contact Number:
          <input
            type="tel"
            placeholder="Your Contact Number"
            value={contactNumber}
            onChange={(e) => setContactNumber(e.target.value)}
            required
          />
        </label>

        <label>
          Type of Garbage:
          <select
            value={wasteType}
            onChange={(e) => setWasteType(e.target.value)}
            required
          >
            <option value="">-- Select --</option>
            <option value="🧴 Plastic">🧴 Plastic</option>
            <option value="🥫Metal(Samantins)">🥫  </option>
            <option value="📄 Paper">📄 Paper</option>
            <option value="🍾 Glass">🍾 Glass</option>
            <option value="🥦 Organic">🥦 Organic</option>
            <option value="💻 Electronic">💻 Electronic</option>
            <option value="👕 Old clothes">👕 Old clothes</option>
            <option value="☠️ Chemicals">☠️ chemicals</option>
            <option value="🧻 Sanitary">🧻 Sanitary</option>
            <option value="Others waste">others waste</option>
            
            

            
          </select>
        </label>

        <button type="submit">Submit Request</button>
      </form>
    </div>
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

