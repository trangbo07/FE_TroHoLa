import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const json = await res.json();
      setLoading(false);
      if (!res.ok) {
        setErrorMsg(json?.error || 'Đăng nhập thất bại');
        return;
      }
      // Lưu token nếu cần
      if (json?.session?.access_token) {
        localStorage.setItem('access_token', json.session.access_token);
      }
      window.location.href = '/user-home';
    } catch (err) {
      setLoading(false);
      setErrorMsg(err.message || 'Lỗi không xác định');
    }
  };

  const handleSocialLogin = (provider) => {
    if (provider === 'facebook') {
      window.location.href = 'http://localhost:5000/api/auth/login/facebook';
      return;
    }
    alert('Provider chưa hỗ trợ');
  };

  return (
    <div className="login-page">
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
        <div className="shape shape-5"></div>
        <div className="shape shape-6"></div>
      </div>
      
      <div className="login-container">
        <div className="login-form">
          <h1 className="login-title">Đăng nhập</h1>
          
          <Form onSubmit={handleSubmit}>
            <Form.Group className="form-group">
              <Form.Control
                type="text"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Tên đăng nhập hoặc email"
                className="form-input"
                tabIndex="1"
                autoComplete="username"
              />
            </Form.Group>
            
            <Form.Group className="form-group">
              <div className="password-container">
                <Form.Control
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Mật khẩu"
                  className="form-input"
                  tabIndex="2"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex="-1"
                  aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                >
                  <i className={`fas fa-eye${showPassword ? '-slash' : ''}`}></i>
                </button>
              </div>
            </Form.Group>
            
            <div className="form-options">
              <Form.Check
                type="checkbox"
                label="Ghi nhớ đăng nhập"
                className="remember-check"
                tabIndex="-1"
              />
              <Link to="/forgot-password" className="forgot-link" tabIndex="4">
                Quên mật khẩu?
              </Link>
            </div>
            
            {errorMsg && <div className="text-danger" style={{ marginBottom: 12 }}>{errorMsg}</div>}
            <Button type="submit" className="login-btn" tabIndex="3" disabled={loading}>
              {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
            </Button>
          </Form>

          {/* Social Login Separator */}
          <div className="social-separator">
            <hr className="separator-line" />
            <span className="separator-text">Hoặc đăng nhập bằng</span>
            <hr className="separator-line" />
          </div>

          {/* Social Login Buttons */}
          <div className="social-login-buttons">
            <Button 
              type="button"
              className="social-btn google-btn"
              onClick={() => handleSocialLogin('google')}
              tabIndex="5"
            >
              <i className="fab fa-google"></i>
              Google
            </Button>
            <Button 
              type="button"
              className="social-btn facebook-btn"
              onClick={() => handleSocialLogin('facebook')}
              tabIndex="6"
            >
              <i className="fab fa-facebook-f"></i>
              Facebook
            </Button>
          </div>
          
          <div className="signup-link">
            <p>
              Chưa có tài khoản? <Link to="/register" tabIndex="7">Đăng ký ngay</Link>
            </p>
          </div>
        </div>
        
        <div className="back-button-container">
          <Link to="/" className="back-button">
            <i className="fas fa-arrow-left"></i>
            <span>Quay lại</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
