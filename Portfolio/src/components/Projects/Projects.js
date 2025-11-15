import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import  conv from "../../Assets/Projects/conv.png";
import gen from "../../Assets/Projects/gen.png";
import chatify from "../../Assets/Projects/chatify.png";
import linkedin from "../../Assets/Projects/Linkedin.png";
import Hostel from "../../Assets/Projects/Hostel.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Chatify"
              description="A full-stack real-time chat app built using the MERN stack and Socket.io, featuring secure authentication, live messaging, and a modern responsive UI.
It integrates Cloudinary for media uploads and uses Zustand for efficient state management.
Designed with TailwindCSS and DaisyUI for a clean user experience.
This project showcases my skills in real-time communication, full-stack integration, and scalable cloud deployment." 
ghLink="https://github.com/Ashwailk07/Real-Time-Chat-App"
              
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={conv}
              isBlog={false}
              title="Converstaional-AI System"
              description="The Conversational AI System is a full-stack MERN application that supports real-time group chat through a WebSocket-powered interface. It integrates Google Gemini to provide instant AI assistance for answering questions, generating code, summarizing conversations, and helping users debug or run code directly from the chat. With a modern React frontend and a structured Node.js/Express backend, the platform creates a collaborative space where users can communicate, learn, and work more efficiently with AI support."
 ghLink="https://github.com/Ashwailk07/Conversational-AI-System"
             
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Hostel}
              isBlog={false}
              title="Hostel-Management-System"
              description="This project, Hostel Management System, is developed using the MERN stack and provides a unified platform for managing both administrative and student functionalities in a hostel environment. On the admin side it supports registration of new students, attendance tracking, complaint handling, mess management, invoice generation and suggestions; on the student side it allows viewing attendance and invoices, raising complaints or suggestions, and requesting mess-offs."
               ghLink="https://github.com/Ashwailk07/Hostel-Management-System"
                        
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={gen}
              isBlog={false}
              title="Generative-AI"
              description="his project is a Streamlit-based application that lets users ask questions about a PDF and instantly get summaries or answers using AI. It finds the most relevant pages from the PDF, extracts the content, and generates brief or detailed responses through the Groq model. The app also includes login, chat history, and multiple summary options, making it easy to understand large documents quickly."
              ghLink="https://github.com/Ashwailk07/Gen-AI"
              
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={linkedin}
              isBlog={false}
              title="LinkedIn-Clone"
              description="A fully functional clone of LinkedIn, built using the MERN stack. This project replicates the core features of LinkedIn, such as user authentication, post creation, real-time feed updates, and profile management — providing a professional social networking experience with a modern UI and smooth user interaction."
              ghLink="https://github.com/Ashwailk07/LinkedIn-Clone-using-MERN-Stack"
              
            />
          </Col>

          
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
