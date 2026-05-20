import { useState } from 'react';
import axios from 'axios';
import '../styles/SignUp.css';

function SignUp() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (!formData.name || !formData.email || !formData.password) {
      setMessage('Please fill in all fields');
      setIsError(true);
      return false;
    }

    const emailRegex = /^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,6}$/;
    if (!emailRegex.test(formData.email)) {
      setMessage('Please enter a valid email address');
      setIsError(true);
      return false;
    }

    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z0-9_-]{6,}$/;
    if (!passwordRegex.test(formData.password)) {
      setMessage('Password must be at least 6 characters');
      setIsError(true);
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!validateForm()) return;

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/auth/signup', formData);
      setMessage(response.data.message);
      setIsError(false);
      setFormData({ name: '', email: '', password: '' });
    } catch (error) {
      setMessage(error.response?.data?.message || 'Something went wrong');
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signpage">
      <div className="signcard">

        <h2>Create Account</h2>
        <p>Join Noir Coffee and start your journey</p>

        {message && (
          <div className={isError ? 'error-msg' : 'success-msg'}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="name"
              className="control"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              className="control"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="control"
              placeholder="Min 6 characters"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="signup-submit-btn" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

        </form>

        <div className="signin-link">
          <p>Already have an account? <a href="/signin">Sign In</a></p>
        </div>

      </div>
    </div>
  );
}

export default SignUp;