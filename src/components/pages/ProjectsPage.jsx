import Layout from '../Layout.jsx';

// Project info with index, image, color class, name, description, tags, and GitHub link
const projects = [
  ["01 / WEB FORM", "form.svg", "project-card--pink", "Subscription Form", "CS601 HW1: A subscription form with input fields, plan selection, and validation.", ["HTML", "CSS", "JavaScript"], 'https://github.com/nrai11/CS601HW1'],
  ["02 / INTERACTIVE UI", "sorter.svg", "project-card--blue", "Animal Sorter", "CS601 HW2: A drag-and-drop interface for sorting cat and dog breeds into categories.", ["JavaScript", "CSS", "HTML"], 'https://github.com/nrai11/CS601HW2'],
  ["03 / PORTFOLIO", "portfolio.svg", "project-card--yellow", "Portfolio", "CS601 HW3: A portfolio website showcasing my coursework and projects.", ["CSS", "HTML"], 'https://github.com/nrai11/CS601HW3'],
  ["04 / ARTIFICIAL INTELLIGENCE", "battleship.svg", "project-card--green", "Battleship Agent", "CS664 Project: A comparison of AI agent strategies for playing Battleship.", ["Python", "AI"], 'https://github.com/nrai11/CS664Project']
];

// Component for projects page with grid of projects
// Adapted from HW3
function ProjectsPage() {
  return (
    <Layout>
      <section className="page-desc-section wrap"><h1>Projects.</h1><p className="page-desc-text">A selection of projects and coursework.</p></section>
      <section className="projects-section section-pad">
        <div className="wrap">
          <section className="projects-main" aria-labelledby="project-list-title">
            <div className="projects-heading"><h2 id="project-list-title">Some of my work</h2></div>
            <div className="project-grid">
              {projects.map(([index, image, color, name, description, tags, githubLink]) => (
                <a className={`project-card ${color}`} href={githubLink} target="_blank" rel="noopener noreferrer" aria-label={`View ${name} on GitHub`} key={name}>
                  <div className="project-topline"><span>{index}</span><span aria-hidden="true">↗</span></div>
                  <img className="project-art" src={`${import.meta.env.BASE_URL}images/${image}`} alt="" aria-hidden="true" />
                  <h3>{name}</h3><p>{description}</p>
                  <ul className="project-tags" aria-label="Technologies">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                </a>
              ))}
            </div>
          </section>
        </div>
      </section>
    </Layout>
  );
}

export default ProjectsPage;
