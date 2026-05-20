import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/SignUp.css';

function SignIn() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!formData.email || !formData.password) {
      setMessage('Please fill in all fields');
      setIsError(true);
      return;
    }

    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/auth/signin', formData);
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/');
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

        <h2>Welcome Back</h2>
        <p>Sign in to your Noir Coffee account</p>

        {message && (
          <div className={isError ? 'error-msg' : 'success-msg'}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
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
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="signup-submit-btn" disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="signin-link">
          <p>Don't have an account? <a href="/signup">Sign Up</a></p>
        </div>

      </div>
    </div>
  );
}

export default SignIn;