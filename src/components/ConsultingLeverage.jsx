import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./ConsultingLeverage.css";

// ICONS (you can replace with your own icons)
import icon1 from "../assets/consulting1.png";
import icon2 from "../assets/consulting2.png"; 
import icon3 from "../assets/consulting3.png";

export default function ConsultingLeverage() {
  return (
    <section className="consulting-section">
      <Container>
        <Row className="align-items-center">
          
          {/* LEFT SIDE */}
          <Col md={6} className="mb-4 mb-md-0">
            <div className="consulting-left">
              <h2>How organizations leverage our consulting services</h2>
              <p>
                Enterprises are increasingly adopting Open Source to develop
                better applications, achieve operational efficiency and dodge
                the associated cost & complexities of proprietary software.
                Ashnik’s Open Source Consulting services offer agile and
                innovative solutions for business critical workloads and
                challenges.
              </p>
            </div>
          </Col>

          {/* RIGHT SIDE */}
          <Col md={6}>
            <div className="consulting-points">

              <div className="point-item">
                <img src={icon1} alt="monitor" />
                <p>
                  To monitor or evolve existing applications or (PoCs)
                </p>
              </div>

              <div className="point-item">
                <img src={icon2} alt="build" />
                <p>
                  To new-age applications and build proof of concepts workloads
                </p>
              </div>

              <div className="point-item">
                <img src={icon3} alt="adopt" />
                <p>
                  To adopt new technologies fitting the business needs
                </p>
              </div>

            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
}
