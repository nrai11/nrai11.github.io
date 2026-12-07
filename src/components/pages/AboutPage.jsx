import Layout from '../Layout.jsx';

// Component for about page with intro and personal info
function AboutPage() {
  return (
    <Layout>
      <section className="intro wrap">
        <div className="intro-col">
          <h1>About Me.</h1>
          <p className="intro-text">Hi, I’m Neha, and I’m a student in BU MET’s Master of Science in Software Development program.</p>
          <p className="intro-text">I’m usually based in Boston, Massachusetts, but I’m currently working from Auckland, New Zealand.</p>
        </div>
        <div className="intro-portrait"><div className="portrait-frame"><img src={`${import.meta.env.BASE_URL}images/About.jpeg`} alt="Neha Rai" /></div></div>
      </section>
      <section className="overview-section section-pad">
        <div className="wrap">
          <div className="overview-grid">
            <article className="overview-card"><span className="overview-number">01</span><h3>Background</h3><p>I grew up in Auckland, New Zealand, and lived there until I moved to Boston in 2017 to study computer engineering at Boston University. I graduated with a bachelor’s degree in 2021.</p></article>
            <article className="overview-card"><span className="overview-number">02</span><h3>Work</h3><p>After my internship at The MathWorks in 2020, I joined full-time as a software engineer in test after graduating. I’ve worked there for the past five years, first on the Polyspace team and now on the Simulink Test team.</p></article>
            <article className="overview-card"><span className="overview-number">03</span><h3>Currently</h3><p>I started the Master of Science in Software Development program in 2024 and am now two courses away from completing it.</p></article>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default AboutPage;
