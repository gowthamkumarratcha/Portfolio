import { techSkills, tools, aiml } from '../../data/skills.js';
import './Skills.css';

function SkillCard({ item }) {
  return (
    <div className="skill-card">
      {item.icon ? (
        <i className={item.icon} style={{ fontSize: '2.5rem' }} />
      ) : (
        <span style={{ fontSize: '2.2rem' }}>🤗</span>
      )}
      <span>{item.name}</span>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <div className="section-kicker">TOOLS I WORK WITH</div>
        <h2 className="section-title">Skills</h2>

        {/* Tech Stack */}
        <div className="skills-group">
          <h3 className="skills-group-title">Tech Stack</h3>
          <div className="skills-grid">
            {techSkills.map((item) => (
              <SkillCard key={item.name} item={item} />
            ))}
          </div>
        </div>

        {/* Tools & Platforms */}
        <div className="skills-group">
          <h3 className="skills-group-title">Tools &amp; Platforms</h3>
          <div className="skills-grid">
            {tools.map((item) => (
              <SkillCard key={item.name} item={item} />
            ))}
          </div>
        </div>

        {/* AI / ML & GenAI */}
        <div className="skills-group">
          <h3 className="skills-group-title">AI / ML &amp; GenAI</h3>
          <div className="aiml-badges">
            {aiml.map((label) => (
              <span className="badge" key={label}>
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
