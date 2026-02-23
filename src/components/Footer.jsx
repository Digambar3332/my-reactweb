import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import {
  BsGeoAlt,
  BsEnvelope,
  BsTelephone,
  BsFacebook,
  BsLinkedin,
  BsYoutube,
} from "react-icons/bs";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#0b2f6b", color: "#cfd8dc" }}>
      <Container fluid className="py-5">
        <Container>
          <Row>
            {/* LEFT MAIN FOOTER */}
            <Col md={8}>
              <Row>
                {/* COMPANY */}
                <Col md={3} className="mb-4">
                  <h6 className="text-white">COMPANY</h6>
                  <ul className="list-unstyled">
                    <li>About Us</li>
                    <li>Careers</li>
                    <li>Life at Ashnik</li>
                    <li>FAQs</li>
                    <li>Contact Us</li>
                  </ul>
                </Col>

                {/* SERVICES */}
                <Col md={3} className="mb-4">
                  <h6 className="text-white">SERVICES</h6>
                  <ul className="list-unstyled">
                    <li>Consulting</li>
                    <li>Technical</li>
                    <li>Migration</li>
                    <li>Managed</li>
                    <li>Training</li>
                  </ul>

                  <h6 className="text-white mt-4">PRODUCTS</h6>
                  <ul className="list-unstyled">
                    <li>Octosum</li>
                    <li>Bomble</li>
                  </ul>
                </Col>

                {/* TECHNOLOGY */}
                <Col md={3} className="mb-4">
                  <h6 className="text-white">TECHNOLOGY</h6>
                  <ul className="list-unstyled">
                    <li>PostgreSQL</li>
                    <li>Kubernetes</li>
                    <li>ELK</li>
                    <li>NGINX</li>
                    <li>Grafana</li>
                    <li>MongoDB</li>
                    <li>Kafka</li>
                    <li>Kong</li>
                  </ul>
                </Col>

                {/* RESOURCES */}
                <Col md={3} className="mb-4">
                  <h6 className="text-white">RESOURCES</h6>
                  <ul className="list-unstyled">
                    <li>Webinars</li>
                    <li>Case Studies</li>
                    <li>Blogs</li>
                    <li>Whitepapers</li>
                    <li>Monthly Newsletter</li>
                    <li>Surveys</li>
                    <li>Ashnik News</li>
                    <li>Events</li>
                  </ul>
                </Col>
              </Row>
            </Col>

            {/* RIGHT BLUE BOX */}
            <Col md={4}>
              <div
                style={{
                  backgroundColor: "#2ea3f2",
                  padding: "25px",
                  height: "100%",
                }}
              >
                <p className="text-white text-start">
                  Established in 2009, Ashnik is a leading open source consulting and services company in Southeast Asia and India, headquartered in Singapore. We empower over 300 global enterprises with advanced solutions in Unified Observability, Streaming Data Pipelines, Database Platforms, and Application Delivery Platforms. Our innovative use of Machine Learning and AI, combined with partnerships with top technology vendors, drives successful digital transformations.
                </p>

                <Button variant="dark" className="mb-3 ">
                  Subscribe
                </Button>
                <span className="text-white ms-2">to Newsletter</span>

                <div className="mt-4 text-white">
                  <p>
                    <BsGeoAlt /> Locate us
                  </p>
                  <p>
                    <BsEnvelope /> success@ashnik.com
                  </p>
                  <p>
                    <BsTelephone /> IN: +91 7996171888
                  </p>
                </div>

                <div className="d-flex gap-3 fs-5 text-white mt-3">
                  <BsFacebook />
                  <BsLinkedin />
                  <BsYoutube />
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </Container>

      {/* BOTTOM BAR */}
      <div
        className="text-center py-3"
        style={{ backgroundColor: "#09275a", fontSize: "14px" }}
      >
        © 2025 Ashnik.com | Terms of use | Privacy Policy | E-Waste Management
      </div>
    </footer>
  );
}
