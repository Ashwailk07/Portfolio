import React from "react";
import { AiOutlineMail } from "react-icons/ai";

import { Container, Row, Col } from "react-bootstrap";
import {
  AiFillGithub,
  AiOutlineTwitter,
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Footer() {
  let date = new Date();
  let year = date.getFullYear();
  return (
    <Container fluid className="footer">
      <Row>
        
        
        <Row className="justify-content-center">
  <Col md="4" className="footer-body d-flex justify-content-center align-items-center">
    <ul className="footer-icons">
      <li className="social-icons">
        <a href="https://github.com/Ashwailk07" target="_blank" rel="noopener noreferrer">
          <AiFillGithub />
        </a>
      </li>
      <li className="social-icons">
        <a href="https://www.linkedin.com/in/ashwail" target="_blank" rel="noopener noreferrer">
          <FaLinkedinIn />
        </a>
      </li>
      <li className="social-icons">
        <a href="mailto:ashwailashu07@gmail.com" target="_blank" rel="noreferrer">
          <AiOutlineMail />
        </a>
      </li>
    </ul>
  </Col>
</Row>

      </Row>
    </Container>
  );
}

export default Footer;
