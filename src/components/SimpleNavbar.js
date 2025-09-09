import React, { useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './SimpleNavbar.css';

const SimpleNavbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  return (
    <header className="simple-header">
      <Container>
        <Row className="align-items-center">
          <Col md={3}>
            <div className="logo">
              <Link to="/" className="logo-link">
                <img src="/images/logo/LogoTo.svg" alt="TRỌ MỚI" className="logo-img" />
                {/* <span className="logo-text">TRỌ HOÀ LẠC</span> */}
              </Link>
            </div>
          </Col>
          <Col md={6} className="d-none d-md-block">
            <nav className="main-nav">
              <Link to="/" className="nav-link">Trang chủ</Link>
              
              <Link to="/rooms" className="nav-link">Nhà trọ, phòng trọ</Link>
              <Link to="/" className="nav-link">Video Review</Link>
              <Link to="/" className="nav-link">Blog</Link>
            </nav>
          </Col>
          <Col md={3}>
            <div className="header-actions">
              <div className="mobile-menu d-md-none">
                <button className={`hamburger-btn ${isMobileMenuOpen ? 'active' : ''}`} onClick={toggleMobileMenu}>
                  <span></span>
                  <span></span>
                  <span></span>
                </button>
              </div>
              <div className="action-buttons">
                <Link to="/login" className="action-link">
                  <i className="fas fa-arrow-right"></i>
                  Đăng nhập
                </Link>
                <Link to="/register" className="action-link">
                  <i className="fas fa-user-plus"></i>
                  Đăng ký
                </Link>
                <Button className="post-btn">
                  <i className="fas fa-bullhorn"></i>
                  Đăng tin Trọ
                </Button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Mobile Side Menu */}
      <div className={`mobile-side-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-overlay" onClick={toggleMobileMenu}></div>
        <div className="mobile-menu-drawer">
          <div className="mobile-menu-header">
            <button className="mobile-menu-close" onClick={toggleMobileMenu}>
              <i className="fas fa-times"></i>
            </button>
          </div>
          <div className="mobile-menu-content">
            <div className="mobile-nav-links">
              <Link to="/" className="mobile-nav-link" onClick={toggleMobileMenu}>
                Trang chủ
              </Link>
              
              <Link to="/rooms" className="mobile-nav-link" onClick={toggleMobileMenu}>
                Nhà trọ, phòng trọ
              </Link>
            
              <Link to="/" className="mobile-nav-link" onClick={toggleMobileMenu}>
                Video Review
              </Link>
              <Link to="/" className="mobile-nav-link" onClick={toggleMobileMenu}>
                Blog
              </Link>
              <Link to="/" className="mobile-nav-link" onClick={toggleMobileMenu}>
                Liên hệ
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation - Mobile Only */}
      <div className="bottom-nav-mobile d-md-none">
        <Link to="/rooms" className="bottom-nav-item active">
          <i className="fas fa-home"></i>
          Phòng trọ
        </Link>
        <Link to="/rooms" className="bottom-nav-item">
          <i className="fas fa-building"></i>
          Nhà nguyên căn
        </Link>
        <Link to="/rooms" className="bottom-nav-item">
          <i className="fas fa-home"></i>
          Căn hộ
        </Link>
        <Link to="/" className="bottom-nav-item">
          <i className="fas fa-video"></i>
          Review
        </Link>
      </div>
    </header>
  );
};

export default SimpleNavbar;
