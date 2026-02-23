import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

export default function GetPricing() {
  return (
    <Container className="py-5" style={{ maxWidth: "700px" }}>
      <h3 className="text-center mb-4">Request Pricing / Inquire Now</h3>

      <p className="text-center small mb-4">
        What technologies and services are you interested in?
      </p>

      {/* TECHNOLOGIES */}
      <h6 className="fw-bold">Technologies</h6>
      <Row className="mb-3">
        <Col md={4}><Form.Check label="PostgreSQL" /></Col>
        <Col md={4}><Form.Check label="My Postgres Tool" /></Col>
        <Col md={4}><Form.Check label="MongoDB" /></Col>

        <Col md={4}><Form.Check label="Kubernetes" /></Col>
        
                         <Col md={4}><Form.Check label="Kafka" /></Col>
        <Col md={4}><Form.Check label="ELK" /></Col>

        <Col md={4}><Form.Check label="NGINX" /></Col>
        <Col md={4}><Form.Check label="Grafana" /></Col>
                  <Col md={4}><Form.Check label="Kong" /></Col>
      </Row>

      {/* SERVICES */}
      <h6 className="fw-bold">Services</h6>
      <Row className="mb-3">
                       <Col md={4}><Form.Check label="Consulting" /></Col>

        <Col md={4}><Form.Check label="Technical" /></Col>
       
        <Col md={4}><Form.Check label="Migration" /></Col>

        
        
                    <Col md={4}><Form.Check label="Managed" /></Col>
        <Col md={4}><Form.Check label="Training" /></Col>
        <Col md={8}>
          <Form.Check label="Flexi Pack (Consulting + Services + Support)" />
        </Col>
      </Row>




      {/* FORM FIELDS */}
      <Form.Group className="mb-3">
        <Form.Control as="textarea" rows={3} placeholder="Inquiry*" />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Control placeholder="Name*" />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Control placeholder="Work Email*" />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Control placeholder="Company*" />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Control placeholder="Job Title / Designation*" />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Control placeholder="Phone*" />
      </Form.Group>

      <Form.Group className="mb-4">
        <Form.Select>
          <option>Country*</option>
          <option>India</option>
          <option>USA</option>
          <option>UK</option>
        </Form.Select>
      </Form.Group>

      <Form.Check
        className="mb-4"
        label="I understand and acknowledge the Ashnik Privacy Policy"
      />

      <div className="text-center">
        <Button variant="primary">Submit Request</Button>
      </div>
    </Container>
  );
}
