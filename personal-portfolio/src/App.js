import React from "react";
import "./App.css";

function App() {
  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <h1>Sobika R</h1>
        <p>Full-Stack Developer & MCA Student</p>
        <div className="links">
          <a href="mailto:sobika060802@gmail.com">Email</a>
          <a href="https://linkedin.com/in/sobika-r-039433298" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/SobikaSobi" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </header>

      {/* Professional Summary */}
      <section>
        <h2>Professional Summary</h2>
        <p>
          Detail-oriented and results-driven computer science professional with
          hands-on experience in full-stack development, version control, and
          collaborative Agile environments. Proficient in Java, RESTful APIs,
          MongoDB, and front-end development using HTML, CSS, and JavaScript.
        </p>
      </section>

      {/* Education */}
      <section>
        <h2>Education</h2>
        <ul>
          <li>MCA | M. Kumarasamy College of Engineering, Karur (2023–2025) – CGPA: 8.6</li>
          <li>B.Sc. in Physics | Vellalar College for Women, Erode (2020–2023) – CGPA: 8.2</li>
          <li>HSC | Saraswathi Matriculation Hr. Sec. School, Salem (2019–2020) – 73.8%</li>
          <li>SSLC | Jayabharath Matriculation Hr. Sec. School, Salem (2018–2019) – 87.8%</li>
        </ul>
      </section>

      {/* Technical Skills */}
      <section>
        <h2>Technical Skills</h2>
        <ul>
          <li>Languages: Java</li>
          <li>Web Technologies: HTML5, CSS3, DOM Manipulation, Responsive Design</li>
          <li>Frameworks: Node.js, Express.js (learning)</li>
          <li>Database: MongoDB, SQL, CRUD Operations</li>
          <li>Tools: GitHub, VS Code, NetBeans</li>
          <li>Design: Figma, Adobe Photoshop</li>
        </ul>
      </section>

      {/* Projects */}
      <section>
        <h2>Projects</h2>
        <div className="project">
          <h3>Tile Tactix (2048 Clone)</h3>
          <p>Browser-based game using JavaScript, HTML5, CSS3 with merge logic, responsive grid, and score tracking.</p>
        </div>
        <div className="project">
          <h3>Digital Task Master</h3>
          <p>Secure task app with JWT, CRUD, MongoDB, and WebSocket for real-time team updates.</p>
        </div>
        <div className="project">
          <h3>Monkeypox Detection Chatbot</h3>
          <p>CNN-based lesion classifier, NLP chatbot for medication recommendations, voice-enabled, Python backend, MySQL DB.</p>
        </div>
      </section>

      {/* Certifications */}
      <section>
        <h2>Certifications</h2>
        <ul>
          <li>Java – HackerRank (Core Java, OOP)</li>
          <li>SQL – CognitiveClasses</li>
          <li>MongoDB – MongoDB University</li>
          <li>Cloud Computing – NPTEL</li>
          <li>Communication – TCS iON</li>
          <li>Business Communication – HP Life</li>
        </ul>
      </section>

      {/* Soft Skills */}
      <section>
        <h2>Soft Skills</h2>
        <ul>
          <li>Analytical & Creative Problem-Solving</li>
          <li>Time Management & Adaptability</li>
          <li>Verbal & Written Communication</li>
          <li>Teamwork & Leadership</li>
        </ul>
      </section>

      {/* Languages Known */}
      <section>
        <h2>Languages Known</h2>
        <p>English, Tamil</p>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2025 Sobika R | Portfolio</p>
      </footer>
    </div>
  );
}

export default App;
