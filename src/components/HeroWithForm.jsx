import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import InquiryForm from "./InquiryForm.jsx";

export default function HeroWithForm() {
  return (
    <div className="hero-wrap">
      <Container fluid className="h-100">
        <Row className="align-items-center justify-content-center hero-row">
        
          <Col xm={12} lg={7} className="text-white hero-left px-5 py-5">
            <h1 className="hero-title">
              Scale digital innovation with Open Source Consulting Services
            </h1>
            <p className="hero-sub">
              Get the best-in-class open source consulting and design. Transform your IT with future-ready platforms.
            </p>
            <Button size="lg" className="me-2">Talk to Our Experts</Button>
          </Col>

        
          <Col xm={12} lg={4} className="form-col px-4 py-5">
            <InquiryForm />
          </Col>
        </Row>
      </Container>
    </div>
  );
}
