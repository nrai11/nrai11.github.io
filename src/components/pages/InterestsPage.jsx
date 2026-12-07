import Layout from '../Layout.jsx';

// Array of interests with index, title, description, and image source
const interests = [
  ["01 / SKIING", "A winter sport I enjoy.", "I’ve been skiing for a couple of years to stay active and enjoy the outdoors during Boston’s cold winters. This photo is from Jay Peak in Vermont.", "images/skiing.jpeg", "Snow-covered mountains and ski trails beneath a cloudy sky, with skiers at the bottom of the slope."],
  ["02 / READING", "Working toward my reading goal.", "I joined a book club a few years ago to meet new people, and we’ve continued meeting every month. I’ve read 50 books so far this year; these are my latest reads.", "images/books.png", "A collection of recent book covers, including novels and manga."],
  ["03 / CROCHET", "Learning to crochet.", "A relatively new hobby; this was my first project.", "images/crochet.jpeg", "A small crochet blue-and-white plush penguin."],
  ["04 / BAKING", "Trying new recipes and making something fun.", "I enjoy trying new recipes. This is one of my favourite cookbooks.", "images/baking.jpg", "The cover of Claire Saffitz's Dessert Person cookbook, featuring a citrus cake."],
];

// Component for interests page with grid of interests
function InterestsPage() {
  return (
    <Layout>
      <section className="page-desc-section wrap"><h1>A few of my interests.</h1><p className="page-desc-text">My hobbies outside of work and school.</p></section>
      <section className="interest-section section-pad"><div className="wrap interest-grid">
        {interests.map(([index, title, description, image, alt], position) => (
          <article className="interest-card" key={index}>
            <img src={`${import.meta.env.BASE_URL}${image}`} alt={alt} decoding="async" />
            <div className="interest-content"><span className="interest-index">{index}</span><h2>{title}</h2><p>{description}</p></div>
          </article>
        ))}
      </div></section>
    </Layout>
  );
}

export default InterestsPage;
