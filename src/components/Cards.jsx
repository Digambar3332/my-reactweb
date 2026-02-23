import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import {
  BsDatabase,
  BsDiagram3,
  BsCloud,
  BsGear,
} from "react-icons/bs";
import { SiKubernetes } from "react-icons/si";

export default function Cards() {
  return (
    <section className="py-5 bg-white">
      <Container>
        {/* Heading */}
        <Row className="mb-5">
          <Col className="text-center">
            <h2 className="fw-semibold">
              Explore Ashnik’s consulting solutions for open source
            </h2>
          </Col>
        </Row>

        {/* Top 3 cards */}
        <Row className="g-4 justify-content-center">
          <Col md={6} lg={4}>
            <Card className="h-100 border-0 shadow-sm p-3">
              <BsDatabase size={40} className="text-primary mb-3" />
              <h5>Database Consulting</h5>
              <ul className="mt-3">
                <li>Database platform assessment</li>
                <li>Capacity planning and sizing</li>
                <li>Architecture design</li>
                <li>High-availability and DR strategies</li>
              </ul>
            </Card>
          </Col>

          <Col md={6} lg={4}>
            <Card className="h-100 border-0 shadow-sm p-3">
              <BsDiagram3 size={40} className="text-primary mb-3" />
              <h5>Data Pipeline Consulting</h5>
              <ul className="mt-3">
                <li>Discovery and assessment</li>
                <li>Choosing right-fit technologies</li>
                <li>Architecture design</li>
                <li>Performance planning</li>
              </ul>
            </Card>
          </Col>

          <Col md={6} lg={4}>
            <Card className="h-100 border-0 shadow-sm p-3">
              <SiKubernetes size={40} className="text-primary mb-3" />
              <h5>Kubernetes Consulting</h5>
              <ul className="mt-3">
                <li>Choosing right-fit platforms</li>
                <li>Tools assessment</li>
                <li>Infrastructure planning and sizing</li>
                <li>Architecture & security planning</li>
              </ul>
            </Card>
          </Col>
        </Row>

        {/* Bottom 2 cards */}
        <Row className="g-4 justify-content-center mt-4">
          <Col md={6} lg={4}>
            <Card className="h-100 border-0 shadow-sm p-3">
              <BsCloud size={40} className="text-primary mb-3" />
              <h5>Cloud Consulting</h5>
              <ul className="mt-3">
                <li>Choosing right-fit platforms</li>
                <li>Choosing tools and technologies</li>
                <li>Deployment & migration strategies</li>
                <li>Security and Opex planning</li>
              </ul>
            </Card>
          </Col>

          <Col md={6} lg={4}>
            <Card className="h-100 border-0 shadow-sm p-3">
              <BsGear size={40} className="text-primary mb-3" />
              <h5>DevOps & Automation Consulting</h5>
              <ul className="mt-3">
                <li>Choosing fitting tools</li>
                <li>Selecting technologies & platforms</li>
                <li>Infrastructure & integration design</li>
                <li>Security & efficiency planning</li>
              </ul>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
