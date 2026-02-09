import React from "react";
import profile from "./assets/profile.jpg";

const LINKS = {
  email: "svelicheti9@gmail.com",
  phone: "+1 603-417-9318",
  // Replace these with your real URLs:
  linkedin: "https://www.linkedin.com/",
  github: "https://github.com/",
  leetcode: "https://leetcode.com/",
};

const EXPERIENCE = [
  {
    company: "Chewy",
    location: "Boston, MA, United States",
    title: "Sr. Java Full Stack Developer",
    dates: "May 2024 – Present",
    bullets: [
      "Designed, built, and operated Java 17 + Spring Boot services supporting critical business workflows with reliability and performance.",
      "Developed RESTful APIs and microservices handling high request volumes (~100K–250K requests/day) with consistent availability.",
      "Implemented backend features for eligibility checks, order processing, and account operations with secure access and correct data handling.",
      "Improved quality using JUnit + Mockito; increased test coverage and reduced regressions through well-tested changes.",
      "Optimized SQL and data modeling; reduced API latency and improved throughput during peak load using async processing patterns.",
      "Applied event-driven architecture using Kafka messaging to decouple services and improve resilience.",
      "Enhanced observability with dashboards and alerts; improved incident detection, RCA, and production support response."
    ],
  },
  {
    company: "Beta Scientifics",
    location: "India",
    title: "Java Full Stack Developer",
    dates: "March 2020 – July 2023",
    bullets: [
      "Built Java + Spring Boot services using microservices and layered architecture principles.",
      "Developed REST and SOAP APIs supporting core workflows with reliable data exchange.",
      "Implemented onboarding and request processing features with secure coding and maintainable service design.",
      "Worked with Oracle/MySQL data models; ensured consistency and performance through strong SQL fundamentals.",
      "Implemented asynchronous/event-driven processing using Kafka and JMS to improve responsiveness and scalability.",
      "Created unit/integration tests using JUnit + Mockito; reduced production defects via testing discipline.",
      "Collaborated with Product, QA, and DevOps teams; supported production monitoring, troubleshooting, and RCA."
    ],
  },
];

const SKILLS = {
  "Languages": ["Java (8–17)", "Oracle SQL", "PL/SQL", "C", "C++"],
  "Backend": ["Spring Boot", "Spring MVC", "Spring Security", "Hibernate", "JPA", "JDBC", "AOP"],
  "Core Java": ["Multithreading", "Concurrency", "Streams", "Collections", "DSA"],
  "Data/Batch": ["Apache Spark (Exposure)", "Spring Batch (Exposure)"],
  "APIs & Messaging": ["REST", "SOAP", "Kafka", "JMS"],
  "Frontend": ["React", "Angular (9+)", "TypeScript", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
  "Databases": ["Oracle", "PostgreSQL", "MySQL", "DB2", "MongoDB", "Cassandra"],
  "Cloud": ["AWS (EC2, Lambda, API Gateway, CloudWatch, IAM)"],
  "CI/CD & DevOps": ["Jenkins", "TeamCity", "Docker", "Git", "CI/CD Pipelines"],
  "Testing": ["JUnit", "Mockito", "Cucumber", "Selenium"],
  "Tools": ["IntelliJ IDEA", "SQL Developer", "JIRA", "Linux/Unix/macOS/Windows"],
};

const CERTIFICATIONS = [
  "AWS Certified Cloud Practitioner",
  "Cisco Certified Network Endpoint Security",
];

export default function App() {
  return (
    <div className="page">
      <Navbar />

      <main className="container">
        <Hero />
        <Section id="about" title="About">
          <p className="text">
            Java 17+ Full Stack Developer with 5+ years building scalable backend systems using Java 8–17, Spring Boot,
            and microservices. Strong in API design, SQL optimization, event-driven patterns (Kafka), and CI/CD.
          </p>
        </Section>

        <Section id="experience" title="Experience">
          <div className="grid">
            {EXPERIENCE.map((job) => (
              <article key={job.company + job.dates} className="card">
                <div className="cardHeader">
                  <div>
                    <h3 className="cardTitle">{job.title}</h3>
                    <div className="muted">
                      {job.company} • {job.location}
                    </div>
                  </div>
                  <div className="pill">{job.dates}</div>
                </div>
                <ul className="list">
                  {job.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid skillsGrid">
            {Object.entries(SKILLS).map(([group, items]) => (
              <div key={group} className="card">
                <h3 className="cardTitle">{group}</h3>
                <div className="tagWrap">
                  {items.map((s) => (
                    <span key={s} className="tag">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="certifications" title="Certifications">
          <div className="card">
            <ul className="list compact">
              {CERTIFICATIONS.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="education" title="Education">
          <div className="card">
            <h3 className="cardTitle">Masters in Computer Science</h3>
            <div className="muted">Rivier University, Nashua, NH, USA</div>
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <div className="card">
            <div className="contactGrid">
              <a className="contactItem" href={`mailto:${LINKS.email}`}>📧 {LINKS.email}</a>
              <a className="contactItem" href={`tel:${LINKS.phone.replace(/ /g, "")}`}>📞 {LINKS.phone}</a>
              <a className="contactItem" target="_blank" rel="noreferrer" href={LINKS.linkedin}>💼 LinkedIn</a>
              <a className="contactItem" target="_blank" rel="noreferrer" href={LINKS.github}>🧑‍💻 GitHub</a>
              <a className="contactItem" target="_blank" rel="noreferrer" href={LINKS.leetcode}>🧠 LeetCode</a>
            </div>
          </div>
        </Section>

        <footer className="footer">
          <span className="muted">© {new Date().getFullYear()} Sravan Kumar Velicheti</span>
        </footer>
      </main>

      <a className="toTop" href="#top" aria-label="Back to top">↑</a>
    </div>
  );

  function Navbar() {
    return (
      <header id="top" className="nav">
        <div className="navInner container">
          <a className="brand" href="#top">Sravan</a>
          <nav className="navLinks">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#certifications">Certs</a>
            <a href="#education">Education</a>
            <a className="btn" href="#contact">Contact</a>
          </nav>
        </div>
      </header>
    );
  }

  function Hero() {
    return (
      <section className="hero">
        <div className="heroLeft">
          <h1 className="h1">Sravan Kumar Velicheti</h1>
          <p className="subtitle">
            Java Full Stack Developer • Spring Boot Microservices • React/Angular • AWS • CI/CD
          </p>
          <div className="heroActions">
            <a className="btn" href="#contact">Hire / Contact</a>
            <a className="btn ghost" href="#experience">View Experience</a>
          </div>
          <div className="floatingTech">
  {[
    "Java",
    "Spring Boot",
    "Microservices",
    "Kafka",
    "React",
    "Angular",
    "AWS",
    "Docker",
    "Jenkins",
    "SQL"
  ].map((tech, i) => (
    <span
      key={tech}
      className="techBubble"
      style={{ animationDelay: `${i * 0.6}s` }}
    >
      {tech}
    </span>
  ))}
          </div>
          <div className="chips">
            <span className="chip">Java 8–17</span>
            <span className="chip">Spring Boot</span>
            <span className="chip">Microservices</span>
            <span className="chip">Kafka</span>
            <span className="chip">AWS</span>
            <span className="chip">Jenkins</span>
          </div>
        </div>

        <div className="heroRight">
          <div className="avatarCard">
            <img className="avatar" src={profile} alt="Sravan profile" />
            <div className="avatarMeta">
              <div className="pill">Open to roles</div>
              <div className="muted small">Backend • Full Stack • Cloud</div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  function Section({ id, title, children }) {
    return (
      <section id={id} className="section">
        <div className="sectionHeader">
          <h2 className="h2">{title}</h2>
          <div className="line" />
        </div>
        {children}
      </section>
    );
  }
}
