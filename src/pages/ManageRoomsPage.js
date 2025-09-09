import React from 'react';
import { Container, Row, Col, Card, Button, Table, Badge } from 'react-bootstrap';

const ManageRoomsPage = () => {
  const rooms = [
    {
      id: 1,
      name: "Phòng trọ Quận 1",
      address: "123 Đường ABC, Quận 1",
      price: "2,500,000",
      status: "available",
      bookings: 3
    },
    {
      id: 2,
      name: "Phòng trọ Quận 2",
      address: "456 Đường XYZ, Quận 2",
      price: "2,000,000",
      status: "occupied",
      bookings: 1
    }
  ];

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <h1>Quản lý phòng trọ</h1>
            <Button variant="success">
              Thêm phòng mới
            </Button>
          </div>
        </Col>
      </Row>
      
      <Row>
        <Col>
          <Card>
            <Card.Body>
              <Table responsive>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Tên phòng</th>
                    <th>Địa chỉ</th>
                    <th>Giá (VNĐ/tháng)</th>
                    <th>Trạng thái</th>
                    <th>Số booking</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {rooms.map((room) => (
                    <tr key={room.id}>
                      <td>{room.id}</td>
                      <td>{room.name}</td>
                      <td>{room.address}</td>
                      <td>{room.price.toLocaleString()}</td>
                      <td>
                        {room.status === 'available' ? (
                          <Badge bg="success">Còn trống</Badge>
                        ) : (
                          <Badge bg="warning">Đã thuê</Badge>
                        )}
                      </td>
                      <td>{room.bookings}</td>
                      <td>
                        <Button variant="outline-primary" size="sm" className="me-2">
                          Sửa
                        </Button>
                        <Button variant="outline-info" size="sm" className="me-2">
                          Xem
                        </Button>
                        <Button variant="outline-danger" size="sm">
                          Xóa
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ManageRoomsPage;
