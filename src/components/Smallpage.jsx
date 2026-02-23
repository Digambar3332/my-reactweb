import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
export default function Smallpage() {
  return (
    <section className="py-5 bg-light">
      <Container>
        <Row className="align-items-center">
          
          {/* Left Text */}
          <Col md={8}>
            <h3 className="fw-semibold">
              Get Pricing and Insights on <br />
              Open Source Consultation
            </h3>
          </Col>

          {/* Right Button */}
          <Col md={4} className="text-md-end mt-4 mt-md-0">
            <Button variant="primary" size="lg">
              Contact Us
            </Button>
          </Col>

        </Row>
      </Container>
    </section>
  );
}