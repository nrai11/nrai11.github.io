import Layout from '../Layout.jsx';

  // Component for resume page content
  function ResumePage() {
  return (
    <Layout>
      <section className="page-desc-section resume-intro wrap">
        <h1>Experience and<br />education.</h1>
        <p className="page-desc-text">A summary of my educational and professional experience.</p>
      </section>
      <section className="resume-section section-pad"><div className="wrap resume-layout">
        <aside className="resume-sidebar">
          <div className="resume-contact"><h2>Contact</h2><a href="mailto:neharai@bu.edu">neharai@bu.edu</a><span>Boston, Massachusetts</span></div>
          <div className="resume-skills"><h2>Skills &amp; Tools</h2><ul><li>C++</li><li>MATLAB</li><li>JavaScript</li><li>Software Testing</li></ul></div>
          <div className="resume-education"><h2>Education</h2><h3>B.S. in Computer Engineering</h3><h4>Minor in Biomedical Engineering</h4><p>Boston University<br />2017 — 2021</p><p>Magna cum laude</p></div>
        </aside>
        <div className="resume-main">
          <section className="resume-block"><h2>Experience</h2>
            <article className="resume-item"><div className="resume-meta"><span>2021–Present</span><span>NATICK, MA</span></div><h3>Software Engineer in Test</h3><p className="resume-org">The MathWorks</p><ul><li>Collaborated with development teams to implement automated unit, integration, system, and performance tests in MATLAB, C++, and JavaScript, achieving more than 85% code coverage across features.</li><li>Reduced violations identified through an internal audit by developing a MATLAB web application that collects data from Jira and Confluence pages and flags discrepancies. More than 30 teams use the application.</li><li>Implemented organization-wide JavaScript linting rules that identify code violating best practices and recommend fixes.</li></ul></article>
            <article className="resume-item"><div className="resume-meta"><span>2020</span><span>NATICK, MA</span></div><h3>Engineering Development Group Intern</h3><p className="resume-org">The MathWorks</p><ul><li>Created a comprehensive test procedure for the C code importer API using MATLAB xUnit class-based tests, achieving more than 90% code coverage.</li><li>Designed and implemented a customer-requested Simulink Test feature that adds configuration options when creating test harnesses, using C++ and MATLAB.</li></ul></article>
            <article className="resume-item"><div className="resume-meta"><span>2019–2021</span><span>BOSTON, MA</span></div><h3>Teaching Assistant</h3><p className="resume-org">Boston University</p><ul><li>Assisted with grading, held office hours, and answered student questions.</li><li>EC327 Introduction to Software Engineering — Fall 2019 and Spring 2020</li><li>EC330 Applied Algorithms for Engineers — Fall 2020</li><li>EC413 Computer Organization — Spring 2021</li></ul></article>
          </section>
        </div>
      </div></section>
    </Layout>
  );
}

export default ResumePage;
