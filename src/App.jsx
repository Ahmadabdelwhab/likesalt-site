const upcomingVideos = [
  {
    number: "01",
    title: "The first video",
    description: "Our launch episode is in the works. Check back soon.",
    className: "video-art-one",
  },
  {
    number: "02",
    title: "Fresh ideas",
    description: "New topics and videos will be shared here as they take shape.",
    className: "video-art-two",
  },
  {
    number: "03",
    title: "More to come",
    description: "This is where the next LikeSalt video will land.",
    className: "video-art-three",
  },
];

export default function App() {
  return (
    <div className="page-shell" id="top">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="LikeSalt home">
          <span className="brand-mark" aria-hidden="true">+</span>
          <span>likesalt</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#videos">Videos</a>
          <a className="nav-cta" href="#connect">Keep in touch</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> New channel in the making</p>
            <h1 id="hero-title">Good ideas,<br />with a little <span>extra flavor.</span></h1>
            <p className="hero-intro">
              LikeSalt is a home for curious minds and thoughtful ideas.
              We are preparing our first YouTube videos now.
            </p>
            <a className="button" href="#videos">
              See what is coming <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="hero-art" role="img" aria-label="A playful LikeSalt salt shaker illustration">
            <div className="art-sun" />
            <div className="art-orbit art-orbit-one" />
            <div className="art-orbit art-orbit-two" />
            <div className="salt-shaker">
              <div className="shaker-cap"><i /><i /><i /></div>
              <div className="shaker-body">
                <span className="shaker-label">LIKE<br />SALT</span>
                <span className="shaker-sparkle" aria-hidden="true">✦</span>
              </div>
            </div>
            <span className="art-spark art-spark-one" aria-hidden="true">✳</span>
            <span className="art-spark art-spark-two" aria-hidden="true">✦</span>
            <span className="art-caption">A pinch of curiosity</span>
          </div>
        </section>

        <section className="content-section about-section" id="about" aria-labelledby="about-title">
          <div className="section-heading">
            <p className="eyebrow">A little about us</p>
            <h2 id="about-title">Curiosity, with<br />a bit more <span>seasoning.</span></h2>
          </div>
          <div className="about-copy">
            <p>
              LikeSalt is an upcoming YouTube channel built around curiosity,
              good questions, and ideas worth sharing.
            </p>
            <p>
              We are shaping the channel and making the first videos. The
              topics and launch date are still to come, so check back for
              updates as things take shape.
            </p>
            <a className="text-link" href="#connect">Follow the launch <span aria-hidden="true">→</span></a>
          </div>
        </section>

        <section className="content-section videos-section" id="videos" aria-labelledby="videos-title">
          <div className="section-heading videos-heading">
            <div>
              <p className="eyebrow">Coming up</p>
              <h2 id="videos-title">On the menu</h2>
            </div>
            <p className="section-note">The first videos are being seasoned.</p>
          </div>
          <div className="video-grid">
            {upcomingVideos.map((video) => (
              <article className="video-card" key={video.number}>
                <div className={`video-art ${video.className}`} aria-hidden="true">
                  <span className="video-number">{video.number}</span>
                  <span className="video-spark">✳</span>
                  <span className="video-status">Coming soon</span>
                </div>
                <div className="video-copy">
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section connect-section" id="connect" aria-labelledby="connect-title">
          <div className="connect-copy">
            <p className="eyebrow">Stay tuned</p>
            <h2 id="connect-title">The next sprinkle<br />is just around the corner.</h2>
            <p>Our YouTube channel and social links will be added here when they are ready.</p>
          </div>
          <div className="social-placeholder">
            <span className="youtube-mark" aria-hidden="true">▶</span>
            <div>
              <strong>YouTube</strong>
              <span>Channel link coming soon</span>
            </div>
            <span className="soon-label">Coming soon</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark" aria-hidden="true">+</span>
          <span>likesalt</span>
        </a>
        <p>Good things take a little seasoning.</p>
        <a className="back-to-top" href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
