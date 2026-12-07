import Layout from '../Layout.jsx';

// Component for about page with intro and personal info
function AboutPage() {
  return (
    <Layout>
      <section className="intro wrap">
        <div className="intro-col">
          <h1>About Me.</h1>
          <p className="intro-text">Hi, I’m Neha, and I’m a student in BU MET’s Master of Science in Software Development program.</p>
          <p className="intro-text">I'm interested in growing as a software developer and applying my background in software testing to building reliable and performant systems. In my job, I've seen how testing and collaboration help deliver dependable software. Through the master's program, I'm expanding my skills in programming and software design.</p>
          <p className="intro-text">I’m usually based in Boston, Massachusetts, but I’m currently working from Auckland, New Zealand.</p>
        </div>
        <div className="intro-portrait"><div className="portrait-frame"><img src={`${import.meta.env.BASE_URL}images/About.jpeg`} alt="Neha Rai" /></div></div>
      </section>
      <section className="overview-section section-pad">
        <div className="wrap">
          <div className="overview-grid">
            <article className="overview-card"><span className="overview-number">01</span><h3>Background</h3><p>I'm originally from St. Louis, Missouri, but grew up in New Zealand, first in Wellington and later in Auckland. I lived there until I moved to Boston in 2017 to study computer engineering at Boston University. I graduated with a bachelor’s degree in 2021.</p></article>
            <article className="overview-card"><span className="overview-number">02</span><h3>Work</h3><p>After my internship at The MathWorks in 2020, I joined full-time as a software engineer in test after graduating. I’ve worked there for the past five years, first on the Polyspace team and now on the Simulink Test team.</p></article>
            <article className="overview-card"><span className="overview-number">03</span><h3>Currently</h3><p>I'm currently in Boston, Massachusetts. I came back to Boston University for the Master of Science in Software Development program in 2025 and am now two courses away from completing it. I expect to graduate in May 2027.</p></article>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default AboutPage;
