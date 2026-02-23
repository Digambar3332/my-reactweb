import React from "react";
import { Container, Row, Col } from "react-bootstrap";

export default function TechnicalServicesDetail() {
  return (
    <Container className="my-5 text-center">
      <h2>
        We design, enable and deliver high performance IT architecture
      </h2>

      <Row className="justify-content-center mt-4">
        {[
          "PostgreSQL",
          "MongoDB",
          "ELK Stack",
          "NGINX",
          "Terraform",
          "Kubernetes",
          "Grafana"
        ].map((tech) => (
          <Col md={3} className="mb-3" key={tech}>
            <div
              style={{
                border: "1px solid #ddd",
                padding: "20px",
                borderRadius: "6px",
                fontWeight: "500"
              }}
            >
              {tech}
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
