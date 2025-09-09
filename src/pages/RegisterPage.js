import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './RegisterPage.css';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Register data:', formData);
  };

  const handleSocialLogin = (provider) => {
    console.log(`Đăng ký bằng ${provider}`);
    // Handle social login logic here
    if (provider === 'google') {
      // Google login logic
      window.open('https://accounts.google.com/oauth/authorize', '_blank');
    } else if (provider === 'facebook') {
      // Facebook login logic
      window.open('https://www.facebook.com/v18.0/dialog/oauth', '_blank');
    }
  };

  return (
    <div className="register-page">
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
        <div className="shape shape-5"></div>
        <div className="shape shape-6"></div>
      </div>
      
      <div className="register-container">
        <div className="register-form">
          <h1 className="register-title">Đăng ký</h1>
          
          <Form onSubmit={handleSubmit}>
            <Form.Group className="form-group">
              <Form.Control
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Tên đăng nhập"
                className="form-input"
                tabIndex="1"
                autoComplete="username"
              />
            </Form.Group>
            
            <Form.Group className="form-group">
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="form-input"
                tabIndex="2"
                autoComplete="email"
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
                  tabIndex="3"
                  autoComplete="new-password"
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
            
            <Form.Group className="form-group">
              <div className="password-container">
                <Form.Control
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Xác nhận mật khẩu"
                  className="form-input"
                  tabIndex="4"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  tabIndex="-1"
                  aria-label={showConfirmPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                >
                  <i className={`fas fa-eye${showConfirmPassword ? '-slash' : ''}`}></i>
                </button>
              </div>
            </Form.Group>
            
            <Button type="submit" className="register-btn" tabIndex="5">
              Đăng ký
            </Button>
          </Form>

          {/* Social Login Separator */}
          <div className="social-separator">
            <hr className="separator-line" />
            <span className="separator-text">Hoặc đăng ký bằng</span>
            <hr className="separator-line" />
          </div>

          {/* Social Login Buttons */}
          <div className="social-login-buttons">
            <Button 
              type="button"
              className="social-btn google-btn"
              onClick={() => handleSocialLogin('google')}
              tabIndex="6"
            >
              <i className="fab fa-google"></i>
              Google
            </Button>
            <Button 
              type="button"
              className="social-btn facebook-btn"
              onClick={() => handleSocialLogin('facebook')}
              tabIndex="7"
            >
              <i className="fab fa-facebook-f"></i>
              Facebook
            </Button>
          </div>
          
          <div className="login-link">
            <p>
              Đã có tài khoản? <Link to="/login" tabIndex="8">Đăng nhập ngay</Link>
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

export default RegisterPage;
