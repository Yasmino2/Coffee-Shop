import { useState } from 'react';
import axios from 'axios';
import '../styles/About.css';
import storyImg from '../assets/coffee.jpg';

function About() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!formData.name || !formData.email || !formData.message) {
      setMessage('Please fill in all fields');
      setIsError(true);
      return;
    }

    const emailRegex = /^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,6}$/;
    if (!emailRegex.test(formData.email)) {
      setMessage('Please enter a valid email address');
      setIsError(true);
      return;
    }

    if (formData.message.length < 10) {
      setMessage('Message must be at least 10 characters');
      setIsError(true);
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/contact', formData);
      setMessage(response.data.message);
      setIsError(false);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setMessage(error.response?.data?.message || 'Something went wrong');
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="about-page">
      <div className="container">

        {/* Header */}
        <div className="about-header">
          <h1>About Us</h1>
          <p>The story behind every cup</p>
        </div>

        {/* Our Story */}
          <div className="story-section">
            <div className="row align-items-center g-4">

              <div className="col-md-6">
                <img src={storyImg} alt="Our Story" className="story-img" />
              </div>

              <div className="col-md-6">
                <h2>Our Story</h2>
                <p>
                  Noir Coffee was born from a simple belief — that a great cup of coffee
                  can change your entire day. Founded in Alexandria, Egypt, we set out to
                  create a space where quality meets comfort, and every visit feels like home.
                </p>
                <p>
                  We source our beans from the finest farms around the world, roast them
                  with care, and train our baristas to craft each cup with precision and passion.
                  Whether you are starting your morning or taking a break from your day,
                  Noir Coffee is your place to slow down and savour the moment.
                </p>
                <p>
                  From our signature espresso blends to freshly baked pastries, everything
                  on our menu is made with love and served with a smile. We are not just a
                  coffee shop — we are a community.
                </p>
              </div>

            </div>
          </div>
        {/* Contact Form */}
        <div className="contact-section">
          <h2>Get in Touch</h2>
          <p>Have a question? We would love to hear from you.</p>

          <div className="contact-card">

            {message && (
              <div className={isError ? 'about-error-msg' : 'about-success-msg'}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="about-form-group">
                <label className="about-label">Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="about-input"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="about-form-group">
                <label className="about-label">Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="about-input"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="about-form-group">
                <label className="about-label">Message</label>
                <textarea
                  name="message"
                  className="about-textarea"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="contact-submit-btn" disabled={loading}>
                {loading ? 'Sending...' : 'Send Message'}
              </button>

            </form>
          </div>
        </div>

      </div>
    </div>
  );
}

export default About;