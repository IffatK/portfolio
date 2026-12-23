import SectionHeading from '../components/SectionHeading.jsx';

export default function About() {
  return <section className="about section-pad" id="about">
    <SectionHeading number="01">About</SectionHeading>
    <div className="about-grid">
      <div className="about-heading"><p className="eyebrow">Builder in progress</p><h2>Thoughtful by<br/>design. <em>Curious</em><br/>by default.</h2><div className="orbit-mark"><span>✳</span><small>LEARN · BUILD · REPEAT</small></div></div>
      <div className="about-content">
        <p className="about-lead">I enjoy turning ideas into functional digital experiences.</p>
        <p>My work sits at the intersection of frontend development, problem-solving and product thinking. From building responsive interfaces to integrating APIs and developing full-stack applications, I enjoy working across different layers of a product.</p>
        <p>I’m particularly interested in creating interfaces that are intuitive, accessible and genuinely useful.</p>
        <div className="about-note"><span className="note-star">✳</span><p>Always building. Always learning. Always refining.</p><span className="note-sign">— Iffat</span></div>
        <div className="about-facts">
          <div><b>06+</b><span>Projects<br/>built</span></div>
          <div><b>02</b><span>Industry<br/>internships</span></div>
          <div><b>∞</b><span>Things left<br/>to build</span></div>
        </div>
      </div>
    </div>
  </section>;
}
