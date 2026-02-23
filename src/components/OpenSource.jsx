import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import {
  BsPeople,
  BsGear,
  BsFlag,
  BsBuilding,
  BsDiagram3,
  BsLightbulb,
} from "react-icons/bs";

// ✅ Local image import
import consultingImg from "../assets/open-source1.jpg";

export default function OpenSource() {
  return (
    <section className="py-5" style={{ backgroundColor: "#0b2f6b" }}>
      <Container>
        <Row className="align-items-center">
          {/* Left Image */}
          <Col lg={5} className="mb-4 mb-lg-0 text-center">
            <img
              src={consultingImg}
              alt="Open Source Consulting"
              className="img-fluid rounded"
            />
          </Col>

          {/* Right Content */}
          <Col lg={7} className="text-white">
            <h2 className="fw-bold mb-4">
              Make the most out of our <br />
              Open Source Consulting services
            </h2>

            <Row className="gy-4">
              <Col md={6} className="d-flex gap-3">
                <BsPeople size={26} />
                <p className="mb-0">
                  Leverage our 12+ years of open source experience
                </p>
              </Col>

              <Col md={6} className="d-flex gap-3">
                <BsGear size={26} />
                <p className="mb-0">
                  Get access to our team of experts to handle your projects
                </p>
              </Col>

              <Col md={6} className="d-flex gap-3">
                <BsFlag size={26} />
                <p className="mb-0">
                  Experience in handling over 200 top organisations in Southeast
                  Asia and India
                </p>
              </Col>

              <Col md={6} className="d-flex gap-3">
                <BsBuilding size={26} />
                <p className="mb-0">
                  Industry-wide proficiency – Banking, Finance, Insurance,
                  Telecoms, Government agencies, and more
                </p>
              </Col>

              <Col md={6} className="d-flex gap-3">
                <BsDiagram3 size={26} />
                <p className="mb-0">
                  Ease of access to different open source technologies
                </p>
              </Col>

              <Col md={6} className="d-flex gap-3">
                <BsLightbulb size={26} />
                <p className="mb-0">
                  Consulting based on open source values and unbiased views
                </p>
              </Col>
            </Row>

            <Button variant="light" className="mt-4 px-4 fw-semibold">
              Get Pricing
            </Button>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
