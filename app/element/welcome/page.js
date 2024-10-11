import ArrowDown from "../arrow-down/page";

export default function Welcome() {
  return (
    <div>
      <section className="hero-section">
        <div className="color-overlay"></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-text">
            <h1>
              Read Manga online
              <strong className="highlight">
                {" "}
                For free on Manga'S{" "}
                <i class="fa-duotone fa-solid fa-ice-cream"></i>{" "}
              </strong>
            </h1>
            <p>
              Kami menghadirkan koleksi manga-manga ternama yang siap menemani
              hari-harimu. Dari aksi epik hingga drama yang menggugah hati,
              temukan cerita favoritmu hanya di sini.
            </p>
            <div className="hero-buttons">
              <a href="#" className="btn btn-primary">
                Top Manga
              </a>
              <a href="#" className="btn btn-secondary">
                Genre
              </a>
            </div>
          </div>
        </div>
        <div className="arrow-down ">
          <ArrowDown />
          <ArrowDown />
        </div>
      </section>
    </div>
  );
}
