import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import flexiImg from "../assets/images/flexi-pack-may.png";

export default function FlexiPack() {
  return (
    <section className="py-5">
      <Container>
        <Row className="align-items-center">
          
          {/* Left Content */}
          <Col md={6}>
            <h2 className="mb-3">
              Simplify your open source journey with Ashnik Flexi Pack!
            </h2>
            <p>
              Get all your open source solutions under one roof – including
              subscriptions, consulting, services, training, cloud migration,
              and automation.
            </p>
            <p>
              Get this combo package for easy usage and adoption today!
            </p>
            <Button variant="primary">Learn More</Button>
          </Col>

          {/* Right Image */}
          <Col md={6} className="text-center">
            <img
              src={flexiImg}
              alt="Ashnik Flexi Pack"
              className="img-fluid"
            />
          </Col>

        </Row>
      </Container>
    </section>
  );
}
