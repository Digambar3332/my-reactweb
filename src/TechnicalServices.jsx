import React from "react";
import { Container, Row, Col, Button, Form } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function TechnicalServices() {
  return (
    <div style={{ background: "#0b132dff", padding: "80px 0" }}>
      <Container>
        <Row className="align-items-center">
          
          {/* LEFT CONTENT */}
          <Col md={6} className="text-white">
            <h1>Get unwavering Open Source Technical Services support</h1>
            <p className="mt-3">
              Create digital-first experiences, modernize your IT and
              achieve agility with Ashnik’s expert technical services.
            </p>

            <Link to="/technical-services-details">
              <Button variant="light" className="mt-3">
                Explore Services →
              </Button>
            </Link>
          </Col>

          {/* RIGHT FORM */}
          <Col md={6}>
            <div style={{ background: "#fff", padding: "25px", borderRadius: "8px" }}>
              <h5 className="mb-3">Make an Inquiry!</h5>

              <Form>
                <Form.Control className="mb-2" placeholder="Name*" />
                <Form.Control className="mb-2" placeholder="Business Email*" />
                <Form.Control className="mb-2" placeholder="Mobile*" />
                <Form.Control className="mb-2" placeholder="Company*" />
                <Form.Control className="mb-2" placeholder="Job Title*" />

                <Button className="w-100 mt-2">Submit</Button>
              </Form>
            </div>
          </Col>

        </Row>
      </Container>
    </div>
  );
}
