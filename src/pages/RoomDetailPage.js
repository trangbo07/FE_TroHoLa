import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
// import { Phone, MapPin, Home, Users, Wifi } from 'lucide-react';
// Thay thế lucide-react bằng Bootstrap icons hoặc FontAwesome
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faPhone, 
  faMapMarkerAlt, 
  faHome, 
  faUsers, 
  faWifi,
  faSnowflake,
  faBath,
  faTshirt,
  faIceCream
} from '@fortawesome/free-solid-svg-icons';
import './RoomDetailPage.css';

const RoomDetailPage = () => {
  const { id } = useParams();
  const data = require('../database.json');

  const room = data.rooms.find((r) => r.id === id) || null;
  const owner = room ? (data.users.find((u) => u.id === room.owner_id) || {}) : {};

  const amenityIds = room ? data.room_amenities.filter((ra) => ra.room_id === room.id).map((ra) => ra.amenity_id) : [];
  const amenities = amenityIds.map((aid) => (data.amenities.find((a) => a.id === aid)?.name)).filter(Boolean);

  const targetIds = room ? data.room_targets.filter((rt) => rt.room_id === room.id).map((rt) => rt.target_id) : [];
  const targets = targetIds.map((tid) => (data.targets.find((t) => t.id === tid)?.name)).filter(Boolean);

  const surroundingIds = room ? data.room_surroundings.filter((rs) => rs.room_id === room.id).map((rs) => rs.surrounding_id) : [];
  const surroundings = surroundingIds.map((sid) => (data.surroundings.find((s) => s.id === sid)?.name)).filter(Boolean);

  // Sử dụng ảnh local thay vì ảnh từ database
  const mainImage = '/images/rooms/room.jpg';
  const displayImages = ['/images/rooms/room.jpg'];

  // Function để lấy icon cho từng tiện nghi
  const getAmenityIcon = (amenityName) => {
    const iconMap = {
      'Wifi': faWifi,
      'Tủ lạnh': faIceCream,
      'Máy giặt': faTshirt,
      'Phòng tắm riêng': faBath,
      'Điều hòa': faSnowflake
    };
    return iconMap[amenityName] || faHome;
  };

  return (
    <div className="room-detail-page-container">
      <Container className="py-4 room-detail">
      {/* Header với breadcrumb */}
      <Row className="mb-3">
        <Col>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><a href="/">Trang chủ</a></li>
              <li className="breadcrumb-item"><a href="/nha-tro-phong-tro">Nhà trọ, phòng trọ</a></li>
              <li className="breadcrumb-item active" aria-current="page">Studio full nội thất</li>
            </ol>
          </nav>
        </Col>
      </Row>

      <Row>
        <Col lg={8}>
          {/* Hình ảnh chính */}
          <Card className="mb-4 shadow-sm">
              <div className="image-gallery">
                <img src={mainImage} alt="Phòng trọ" className="main-image" />
                <div className="image-grid mt-2">
                  {displayImages.slice(1, 5).map((img, index) => (
                    <img key={index} src={img} alt={`Hình ${index + 2}`} className="thumbnail-image" />
                  ))}
                  {displayImages.length > 5 && (
                    <div className="more-images">
                      <span>+{displayImages.length - 5}</span>
                    </div>
                  )}
                </div>
              </div>
          </Card>

          {/* Thông tin chi tiết */}
          <Card className="mb-4 shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-start mb-3">
                <h1 className="room-title">{room ? room.title : 'Không tìm thấy phòng'}</h1>
                {room && (
                  <Badge bg={room.status === 'available' ? 'success' : 'danger'} className="status-badge">
                    {room.status === 'available' ? 'Còn trống' : 'Đã đặt'}
                  </Badge>
                )}
              </div>

              <div className="price-section mb-4">
                <h2 className="price-text">{room ? room.price.toLocaleString('vi-VN') : 0} VNĐ/tháng</h2>
                <div className="room-specs">
                  <span className="spec-item">
                    <FontAwesomeIcon icon={faHome} size="sm" className="me-1" style={{ color: 'var(--secondary-color)' }} />
                    Khoảng {room ? room.area : 0}m²
                  </span>
                  <span className="spec-item">
                    <FontAwesomeIcon icon={faUsers} size="sm" className="me-1" style={{ color: 'var(--secondary-color)' }} />
                    Ngày đăng: 18-08-2025
                  </span>
                </div>
              </div>

              {/* Địa chỉ */}
              <div className="info-section mb-4">
                <h5 className="section-title">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="me-2" style={{ color: 'var(--secondary-color)' }} />
                  Địa chỉ
                </h5>
                <p className="address-text">{room ? room.address : '-'}</p>
              </div>

              {/* Mô tả */}
              <div className="info-section mb-4">
                <h5 className="section-title">Giới thiệu</h5>
                <p><strong>Mô tả:</strong> {room && room.description ? room.description : 'Phòng trọ chất lượng, tiện nghi đầy đủ, vị trí thuận lợi cho việc đi lại và sinh hoạt.'}</p>
                <p><strong>Tổng quan:</strong> Phòng được thiết kế hiện đại, thoáng mát, phù hợp cho sinh viên và người đi làm.</p>
                {room && (
                  <div className="room-stats mt-3">
                    <div className="stat-item">
                      <strong>Mã phòng:</strong> {room.id}
                    </div>
                    <div className="stat-item">
                      <strong>Diện tích:</strong> {room.area}m²
                    </div>
                    <div className="stat-item">
                      <strong>Trạng thái:</strong> 
                      <span className={`ms-2 ${room.status === 'available' ? 'text-success' : 'text-danger'}`}>
                        {room.status === 'available' ? 'Còn trống' : 'Đã có người thuê'}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Đối tượng */}
              {targets.length > 0 && (
                <div className="info-section mb-4">
                  <h5 className="section-title">Đối tượng</h5>
                  <div className="tags-container">
                    {targets.map((target, index) => (
                      <Badge key={index} bg="light" text="dark" className="me-2 mb-2 tag-badge">
                        {target}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Tiện nghi */}
              {amenities.length > 0 && (
                <div className="info-section mb-4">
                  <h5 className="section-title">
                    
                    Tiện nghi
                  </h5>
                  <div className="amenities-grid">
                    {amenities.map((amenity, index) => (
                      <div key={index} className="amenity-item">
                        <FontAwesomeIcon 
                          icon={getAmenityIcon(amenity)} 
                          className="amenity-icon me-2" 
                          style={{ color: 'var(--secondary-color)', fontSize: '16px' }}
                        />
                        {amenity}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Môi trường xung quanh */}
              <div className="info-section mb-4">
                <h5 className="section-title">Môi trường xung quanh</h5>
                <div className="tags-container">
                  {surroundings.length > 0 ? (
                    surroundings.map((surrounding, index) => (
                      <Badge 
                        key={index} 
                        bg="light" 
                        text="dark" 
                        className="me-2 mb-2 tag-badge border"
                        style={{ borderColor: 'var(--primary-color)' }}
                      >
                        {surrounding}
                      </Badge>
                    ))
                  ) : (
                    <p className="text-muted">Đang cập nhật thông tin môi trường xung quanh...</p>
                  )}
                </div>
              </div>

              {/* Thông tin liên hệ */}
              <div className="info-section">
                <h5 className="section-title">Thông tin liên hệ</h5>
                <div className="contact-info">
                  <p><strong>Chủ trọ:</strong> {owner?.name || 'Đang cập nhật'}</p>
                  <p><strong>Số điện thoại:</strong> {owner?.phone || 'Đang cập nhật'}</p>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Sidebar đặt phòng */}
        <Col lg={4}>
          <Card className="booking-card sticky-top shadow-sm">
            <Card.Body>
              <h4 className="booking-title">Liên hệ chủ trọ</h4>
              <div className="price-highlight mb-3">
                <span className="price-number">{room ? room.price.toLocaleString('vi-VN') : 0} ₫</span>
                <span className="price-period">/tháng</span>
              </div>
              
              <p className="booking-description">
                {room && room.status === 'available' 
                  ? 'Phòng này đang còn trống và sẵn sàng cho thuê.' 
                  : 'Phòng hiện đã được đặt.'
                }
              </p>

              <div className="booking-actions">
                <Button 
                  variant="success" 
                  size="lg" 
                  className="w-100 mb-3 booking-btn"
                  disabled={!room || room.status !== 'available'}
                >
                  <FontAwesomeIcon icon={faPhone} size="sm" className="me-2" style={{ color: 'white' }} />
                  Liên hệ chủ trọ
                </Button>

                {owner && owner.phone && (
                  <Button 
                    as="a" 
                    href={`tel:${owner.phone}`} 
                    variant="outline-primary" 
                    className="w-100 call-btn"
                  >
                    <FontAwesomeIcon icon={faPhone} size="sm" className="me-2" style={{ color: 'var(--secondary-color)' }} />
                    Gọi ngay: {owner.phone}
                  </Button>
                )}
              </div>

              <div className="safety-note mt-3">
                <small className="text-muted">
                  💡 Lưu ý: Hãy kiểm tra kỹ thông tin và xem trực tiếp phòng trước khi đặt cọc.
                </small>
              </div>
            </Card.Body>
          </Card>

          {/* Bản đồ */}
          <Card className="mt-4 shadow-sm">
            <Card.Body>
              <h5 className="mb-3">Đường đi</h5>
              <div className="map-placeholder">
                <p className="text-muted py-4">
                  <FontAwesomeIcon icon={faMapMarkerAlt} size="lg" className="mb-2" style={{ color: 'var(--secondary-color)' }} />
                  <br />
                  Bản đồ vị trí
                  <br />
                  <small>{room ? room.address : 'Phan Huy Ích, Phường 14, Quận Gò Vấp'}</small>
                </p>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      </Container>
    </div>
  );
};

export default RoomDetailPage;
