export default function App() {
  return (
    <main>
      <header>
        <a className="brand" href="/" aria-label="LikeSalt home">
          <span aria-hidden="true">+</span> likesalt
        </a>
        <p>A channel in the making</p>
      </header>

      <section className="hero">
        <p className="eyebrow">Something good is cooking</p>
        <h1>A little salt.<br />A lot of <span>flavor.</span></h1>
        <p className="intro">
          LikeSalt is a new YouTube channel for curious minds and good ideas.
          The first videos are on their way.
        </p>
        <p className="coming-soon">Find us on YouTube soon</p>
      </section>

      <footer>
        <span>Good things take a little seasoning.</span>
        <span>likesalt.net</span>
      </footer>
    </main>
  );
}
