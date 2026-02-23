import React from "react";
import { Card, Form, Button } from "react-bootstrap";

export default function InquiryForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const form = new FormData(e.target);
    const data = Object.fromEntries(form.entries());
    console.log("form submit:", data);
    alert("Form submitted (check console) — wire this to an API later.");
  };

  return (
    <Card className="inquiry-card shadow-sm">
      <Card.Body>
        <Card.Title className="mb-3">Make an Inquiry!</Card.Title>
        <Form onSubmit={handleSubmit}>
          <Form.Control name="name" placeholder="Name*" className="mb-2" />
          <Form.Control name="email" type="email" placeholder="Business Email*" className="mb-2" />
          <Form.Control type="tel" placeholder="Enter mobile number*" maxLength={10} pattern="[0-9]{10}" requiredclassName="mb-3" />
          <Form.Control name="company" placeholder="Company*" className="mb-2" />
          <Form.Control name="job" placeholder="Job Title*" className="mb-2" />
          <Form.Select name="country" className="mb-3">
            <option value="">Country*</option>
            <option>India</option>
            <option>United States</option>
            <option>United Kingdom</option>
          </Form.Select>

          <Form.Check
            type="checkbox"
            id="privacy"
            label="I agree to the privacy policy"
            className="mb-3"
            name="privacy"
          />

          <Button type="submit" className="w-100" variant="primary">Submit</Button>
        </Form>
      </Card.Body>
    </Card>
  );
}
