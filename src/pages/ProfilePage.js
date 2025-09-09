import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Badge } from 'react-bootstrap';

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      setLoading(false);
      setError('Bạn chưa đăng nhập');
      return;
    }
    (async () => {
      try {
        const res = await fetch('http://localhost:5000/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json?.error || 'Không lấy được thông tin người dùng');
        setUser(json.user);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const displayName = user?.user_metadata?.full_name || user?.user_metadata?.name || user?.email || 'Người dùng';
  const email = user?.email || '';
  const avatarUrl = user?.user_metadata?.avatar_url || user?.user_metadata?.picture || '/images/logo/LogoTo.svg';

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    window.location.href = '/login';
  };

  return (
    <Container className="py-4">
      <Row>
        <Col lg={8}>
          <Card className="mb-4">
            <Card.Body>
              <h2 className="mb-4">Hồ sơ cá nhân</h2>
              {loading && <div>Đang tải...</div>}
              {error && !loading && <div className="text-danger mb-3">{error}</div>}
              
              <Form>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Họ và tên</Form.Label>
                      <Form.Control type="text" defaultValue={displayName} readOnly />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control type="email" defaultValue={email} readOnly />
                    </Form.Group>
                  </Col>
                </Row>
                
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Số điện thoại</Form.Label>
                      <Form.Control type="tel" placeholder="Chưa cập nhật" readOnly />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Zalo</Form.Label>
                      <Form.Control type="text" placeholder="Chưa cập nhật" readOnly />
                    </Form.Group>
                  </Col>
                </Row>
                
                <Form.Group className="mb-3">
                  <Form.Label>Địa chỉ</Form.Label>
                  <Form.Control as="textarea" rows={3} placeholder="Chưa cập nhật" readOnly />
                </Form.Group>
                
                <Button variant="primary" type="button" disabled>
                  Cập nhật thông tin (sắp có)
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={4}>
          <Card className="mb-4">
            <Card.Body>
              <h4>Thông tin tài khoản</h4>
              <div className="d-flex align-items-center mb-3" style={{ gap: 12 }}>
                <img src={avatarUrl} alt="avatar" style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover' }} />
                <div>
                  <div style={{ fontWeight: 600 }}>{displayName}</div>
                  <div style={{ color: '#6b7280', fontSize: 14 }}>{email}</div>
                </div>
              </div>
              <p><strong>Vai trò:</strong> <Badge bg="info">Người thuê</Badge></p>
              {user?.created_at && (
                <p><strong>Ngày tham gia:</strong> {new Date(user.created_at).toLocaleDateString()}</p>
              )}
            </Card.Body>
          </Card>
          
          <Card>
            <Card.Body>
              <h4>Bảo mật</h4>
              <Button variant="outline-warning" className="w-100 mb-2" disabled>
                Đổi mật khẩu (OAuth)
              </Button>
              <Button variant="outline-danger" className="w-100" onClick={handleLogout}>
                Đăng xuất
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ProfilePage;
