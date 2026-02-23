import React, { useState } from "react";
import { Navbar, Nav, Container, Button, Row, Col,} from "react-bootstrap";
import "./MegaMenu.css";
import { Form } from "react-bootstrap";
import { BsSearch } from "react-icons/bs";
import { useNavigate } from "react-router-dom";






// SERVICE ICONS
import dbIcon from "../assets/building-DB-blue.png";
import streamIcon from "../assets/building-pipeline2-blue.png";
import observeIcon from "../assets/Observability-Platform3-icon.png";
import kubeIcon from "../assets/enabling-kubernetes4-blue.png";
import devopsIcon from "../assets/devops-auto5-blue.png";


import postgresIcon from "../assets/mypostgres-logo-1.png";
import kongIcon from "../assets/kong-logo.png";
import elasticIcon from "../assets/Elastic-icon.png";
import nginxIcon from "../assets/Ngnix-logo.png";
import mongoIcon from "../assets/mongodb-blue.png";
import kafkaIcon from "../assets/confluent-blue.png";
import grafanaIcon from "../assets/grafana-logo.png";
import kubernetesIcon from "../assets/Kubernetes-logo.png";



export default function TopNavbar() {
  const [activeMenu, setActiveMenu] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const navigate = useNavigate();
    



  return (
    <Navbar bg="light" expand="lg" className="shadow-sm position-relative">
      <Container>
        <Navbar.Brand href="#">ASHNIK.</Navbar.Brand>

        <Nav className="ms-auto align-items-center">

          <Nav.Link
            href="#"
            className="menu-link"
            onMouseEnter={() => setActiveMenu("services")}
          >
            Services <span className="dropdown-arrow">▾</span>
          </Nav.Link>

          <Nav.Link
            href="#"
            className="menu-link"
            onMouseEnter={() => setActiveMenu("technologies")}
          >
            Technologies <span className="dropdown-arrow">▾</span>
          </Nav.Link>

          <Nav.Link
            href="#"
            className="menu-link"
            onMouseEnter={() => setActiveMenu("solutions")}
          >
            Solutions <span className="dropdown-arrow">▾</span>
          </Nav.Link>

          <Nav.Link
            href="#"
            className="menu-link"
            onMouseEnter={() => setActiveMenu("resources")}
          >
            Resources <span className="dropdown-arrow">▾</span>
          </Nav.Link>

          <Button className="ms-3" onClick={() => navigate("/get-pricing")}>
  Get Pricing
</Button>

{/* 🔍 Search Icon + Input */}
<div className="ms-3 d-flex align-items-center">
  <BsSearch
    size={18}
    style={{ cursor: "pointer" }}
    onClick={() => setShowSearch(!showSearch)}
  />

  {showSearch && (
    <Form className="ms-2">
      <Form.Control
        type="search"
        placeholder="Search"
        size="sm"
        autoFocus
      />
    </Form>
  )}
</div>

          
        </Nav>
        
      </Container>

      {/* ================= SHARED MEGA MENU ================= */}
      {activeMenu !== "" && (
        <div
          className="shared-mega-menu"
          onMouseLeave={() => setActiveMenu("")}
        >
          <Container>
            <Row>

              {activeMenu === "services" && (
                <>
                   <Col md={4}>
                    <h6 className="fw-bold">Open Source Services</h6>
                    <ul className="list-unstyled">
                      <li>Consulting Services</li>
                      <li><li
  style={{ cursor: "pointer" }}
  onClick={() => {
    setActiveMenu("");          // close mega menu
    navigate("/technical-services"); // open page
  }}
>
  Technical Services
</li>
</li>
                      <li>Migration Services</li>
                      <li>Managed Services</li>
                      <li>Open Source Training</li>
                    </ul>
                  </Col>

                  <Col md={4}>
                    <h6 className="fw-bold">Digital Transformation</h6>
                    <ul className="digital-list">
                      <li><img src={dbIcon} alt="" /> Database Platform</li>
                      <li><img src={streamIcon} alt="" /> Streaming Datapipeline</li>
                      <li><img src={observeIcon} alt="" /> Unified Observability</li>
                      <li><img src={kubeIcon} alt="" /> Kubernetes & Cloud</li>
                      <li><img src={devopsIcon} alt="" /> DevOps & Automation</li>
                    </ul>
                  </Col>

                  <Col md={4}>
                    <div className="tech-card">
                      <h6 className="fw-bold"><img src="src/assets/Observability-Platform7-300x130.jpg"></img>Unified Observability</h6>
                      <p className="small">
                        Revolutionize your CX with Unified Observability
                      </p>
                      <Button size="sm">Know More →</Button>
                    </div>
                  </Col>
                </>
              )}

              {activeMenu === "technologies" && (
                <>
                  <Col md={3}>
                  <ul className="digital-list">
                        <li><img src={postgresIcon }alt="" /> PostgreSQL</li>
                        <li><img src={kongIcon} alt="" />Kong</li>
                        <li><img src={elasticIcon} alt="" />Elastic</li>
                        <li><img src={nginxIcon} alt="" />NGINX</li>
                        

      
                    </ul>
                  </Col>

                  <Col md={3}>
                    <ul className="digital-list">
                       <li><img src={mongoIcon} alt="" /> MongoDB</li>
                        <li><img src={kafkaIcon} alt="" /> Kafka</li>
                        <li><img src={grafanaIcon} alt="" /> Grafana</li>
                        <li><img src={kubernetesIcon } alt="" /> Kubernetes</li>
                      
                    </ul>
                  </Col>

                  <Col md={3}>
                    <div className="tech-card">
                      <h6 className="fw-bold">CloudOps Automation Tool</h6>
                      <p className="small">
                        Infrastructure monitoring and deployment.
                      </p>
                      <a href="#">Book a Demo →</a>
                    </div>
                  </Col>

                  <Col md={3}>
  <div className="tech-card">
    <img
      src="src/assets/Newsletter-casestady-300x169.jpg"
      alt=""
      style={{
        width: "100%",
        height: "auto",
        borderRadius: "6px",
        marginBottom: "8px"
      }}
    />

    <h6 className="fw-bold">Indonesia's top digital</h6>

    <p className="small">
      credit service provider.
    </p>

    <a href="#">Read Case Study →</a>
  </div>
</Col>
                </>
              )}

              {activeMenu === "solutions" && (
                <>
                  <Col md={3}>
                    <div className="tech-card">
                      <h6 className="fw-bold"><img src="src/assets/Observability-Platform7-300x130.jpg"></img>Revolutionize Your CX with Unified Observability
</h6>
                      <p className="small">
                        
                      </p>
                      <Button size="sm">Explore More →</Button>
                    </div>
                  </Col>

                  <Col md={3}>
                    <div className="tech-card">
                      <h6 className="fw-bold"><img src="src/assets/my-postgres.png"></img>Automate and monitor your PostgreSQL with ease.
</h6>
                      <p className="small">
                        
                      </p>
                      <Button size="sm">Explore More →</Button>
                    </div>
                  </Col>

                  <Col md={3}>
                    <div className="tech-card">
                      <h6 className="fw-bold"><img src="src/assets/cloudOps-auto.jpg"></img>The CloudOps Automation Tool for easy Infrastructure deployment and monitoring</h6>
                      <p className="small">
                        
                      </p>
                      <Button size="sm">Book a Demo  →</Button>
                    </div>
                  </Col>

                  <Col md={3}>
                    <div className="tech-card">
                      <h6 className="fw-bold"><img src="src/assets/streaming-data.png"></img>Maximize Potential of Your Data with Streaming Data Pipeline Architecture</h6>
                      <p className="small">
                        
                      </p>
                      <Button size="sm">Explore More →</Button>
                    </div>
                  </Col>


                </>
              )}

              {activeMenu === "resources" && (
                <>
                  <Col md={3}>
                    <ul className="tech-list">
                      <li>Webinars</li>
                      <li>Case Studies</li>
                      <li>Blogs</li>
                      <li>Whitepapers</li>
                      <li>Monthly Newsletter</li>
                    </ul>

                    <Button size="sm">Explore More →</Button>
                  </Col>

                  <Col md={3}>
                    <ul className="tech-list">
                      <li>Videos</li>
                      <li>Open Source Survey</li>
                      <li>Ashnik News</li>
                      <li>Events</li>
                      <li>Quiz</li>
                    </ul>

                    <Button size="sm">Explore More →</Button>
                  </Col>

                 <Col md={3}>
  <div className="tech-card p-3 bg-white rounded">
    <img
      src="src/assets/end-to-end-unified.jpg"
      alt="End to End Observability"
      className="img-fluid rounded mb-3"
    />

    <h6 className="fw-bold">
      End-to-End Traceability and Unified Observability for the Modern Infrastructure
    </h6>

    <Button size="sm">Explore More →</Button>
  </div>
</Col>

<Col md={3}>
  <div className="tech-card p-3 bg-white rounded">
    <img
      src="src/assets/kb-video.jpg"
      alt="Kubernetes Auto Scale"
      className="img-fluid rounded mb-3"
    />

    <h6 className="fw-bold">
      Watch: How to auto-scale in deployments using Kubernetes (K8s): A Technical Demo
    </h6>

    <Button size="sm">Watch Vedio →</Button>
  </div>
</Col>

                </>
              )}

            </Row>
          </Container>
        </div>
      )}
    </Navbar>
  );
}