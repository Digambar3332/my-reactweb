import { Container, Row, Col } from "react-bootstrap";
import "./ServicesSection.css";

export default function ServicesSection() {
  return (
    <section className="services-section">
      <Container>
        <Row>

          {/* LEFT COLUMN */}
          <Col md={4}>
            <h6 className="section-title">Open Source Services</h6>
            <ul className="list-unstyled service-list">
              <li>Consulting Services</li>
              <li>Technical Services</li>
              <li>Migration Services</li>
              <li>Managed Services</li>
              <li>Open Source Training</li>
            </ul>
          </Col>

          {/* MIDDLE COLUMN */}
          <Col md={4}>
            <h6 className="section-title">Digital Transformation</h6>
            <ul className="list-unstyled dt-list">
              <li>
                <img src="/icons/building-DB-blue.png" />
                Database Platform
              </li>
              <li>
                <img src="/icons/building-pipeline2-blue.png" />
                Streaming Datapipeline
              </li>
              <li>
                <img src="/icons/Observability-Platform3-icon.png" />
                Unified Observability Platform
              </li>
              <li>
                <img src="/icons/enabling-kubernetes4-blue.png" />
                Kubernetes & Cloud Platform
              </li>
              <li>
                <img src="/icons/devops-auto5-blue.png" />
                DevOps & Automation
              </li>
            </ul>
          </Col>

          {/* RIGHT COLUMN */}
          <Col md={4} className="text-center">
            <img
              src="/icons/Observability-Platform7-300x130.jpg"
              className="obs-logo"
            />
            <h5 className="fw-bold mt-3">Unified Observability</h5>
            <p className="small">
              Revolutionize your CX with Unified Observability
            </p>
            <a href="#" className="know-more">
              Know More →
            </a>
          </Col>

        </Row>

        {/* BOTTOM LINKS */}
        <Row className="mt-4">
          <Col md={6}>
            <a href="#" className="bottom-link">
              CloudOps Automation Tool →
            </a>
          </Col>
          <Col md={6} className="text-md-end">
            <a href="#" className="bottom-link">
              Multi-Cloud Resources →
            </a>
          </Col>
        </Row>

      </Container>
    </section>
  );
}
