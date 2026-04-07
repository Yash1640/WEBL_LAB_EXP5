import React, { useState } from 'react';
import './FormComponent.css';

const FormComponent = () => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Behind-the-hood processing
      const nameParts = formData.name.trim().split(' ');
      const firstName = nameParts[0];
      const domain = formData.email.split('@')[1];
      const generatedId = `USR-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
      const isBusinessEmail = !['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com'].includes(domain.toLowerCase());

      const processedData = {
        ...formData,
        firstName,
        domain,
        generatedId,
        userType: isBusinessEmail ? 'Business/Corporate' : 'Standard User'
      };

      setSubmittedData(processedData);
      
      // Clear form inputs after a slight delay
      setTimeout(() => {
        setFormData({ name: '', email: '' });
      }, 500);
    }
  };

  return (
    <div className="form-container">
      <div className="glass-card">
        <h2 className="form-title">Contact Us</h2>
        <form onSubmit={handleSubmit} className="modern-form" noValidate>
          <div className="input-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className={errors.name ? 'input-error' : ''}
              autoComplete="name"
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className={errors.email ? 'input-error' : ''}
              autoComplete="email"
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>
      </div>

      {submittedData && (
        <div className="success-card fade-in">
          <h3>Form Submitted & Processed!</h3>
          <div className="submitted-info">
            <h4 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>Original Input:</h4>
            <p><strong>Name:</strong> {submittedData.name}</p>
            <p><strong>Email:</strong> {submittedData.email}</p>
            
            <hr style={{ border: 'none', borderTop: '1px solid rgba(0,0,0,0.1)', margin: '15px 0' }} />
            
            <h4 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>Processed Insights:</h4>
            <p><strong>Generated ID:</strong> <code>{submittedData.generatedId}</code></p>
            <p><strong>First Name:</strong> {submittedData.firstName}</p>
            <p><strong>Email Domain:</strong> {submittedData.domain}</p>
            <p><strong>System Account Type:</strong> {submittedData.userType}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default FormComponent;
