import { FaExternalLinkAlt } from 'react-icons/fa';
import './About.css';

const education = [
  { period: '2019 – 2020', title: 'Secondary School · 10th', place: 'Noble E.M. School', result: 'CGPA 8.7 / 10' },
  { period: '2020 – 2022', title: 'Intermediate · MPC', place: 'Narayana Junior College', result: 'CGPA 8.1 / 10' },
  { period: '2022 – 2026', title: 'B.Tech · Computer Science & Engineering', place: 'Koneru Lakshmaiah Deemed University', result: 'CGPA 9.13 / 10' },
  { period: 'Present', title: 'Python Full Stack with Gen AI', place: 'NxtWave Intensive', result: 'Currently learning' },
];

const certifications = [
  { issuer: 'Amazon Web Services', title: 'AWS Certified Cloud Practitioner', code: 'AWS' },
  { issuer: 'Red Hat', title: 'Red Hat Certified Enterprise Application Developer', code: 'RH' },
  { issuer: 'Salesforce', title: 'Salesforce AI', code: 'AI' },
  { issuer: 'Wipro TalentNext', title: 'Digital Skills', code: 'DT' },
];

const verificationUrl = 'https://drive.google.com/drive/folders/1seSxNBYi0x7bNxrZal5dGB_IqWiNgm2Q?usp=drive_link';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="section-kicker">BACKGROUND &amp; CREDENTIALS</div>
        <h2 className="section-title">Learning, building, and growing as an engineer.</h2>
        <p className="about-intro">A quick view of my education, current training and professional certifications.</p>

        <div className="about-details-grid">
          <section className="education-panel" aria-labelledby="education-heading">
            <div className="about-panel-heading"><div><p className="about-panel-kicker">MY JOURNEY</p><h3 id="education-heading">Education &amp; learning</h3></div><span className="education-count">04 milestones</span></div>
            <ol className="education-timeline">
              {education.map((item) => (
                <li className="education-item" key={item.period}>
                  <span className="education-marker" aria-hidden="true" />
                  <div className="education-item-content">
                    <div className="education-item-top"><time>{item.period}</time><span className="education-result">{item.result}</span></div>
                    <h4>{item.title}</h4>
                    <p>{item.place}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="certifications-panel" aria-labelledby="certifications-heading">
            <div className="about-panel-heading"><div><p className="about-panel-kicker">CERTIFICATIONS</p><h3 id="certifications-heading">Credentials I’ve earned</h3></div></div>
            <div className="certifications-list">
              {certifications.map((item) => (
                <article className="certification-card" key={item.title}>
                  <span className="certification-code" aria-hidden="true">{item.code}</span>
                  <div><p>{item.issuer}</p><h4>{item.title}</h4></div>
                </article>
              ))}
            </div>
            <a className="credentials-link" href={verificationUrl} target="_blank" rel="noopener noreferrer">View credentials &amp; verify <FaExternalLinkAlt aria-hidden="true" /></a>
          </section>
        </div>
      </div>
    </section>
  );
}
