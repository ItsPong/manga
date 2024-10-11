import ArrowDown from "../arrow-down/page";

export default function Header() {
  return (
    <header>
      <div className="logo-search-container">
        <div id="home" className="logo">
          <a href="#home">Manga'S</a>
          <i class="fa-duotone fa-solid fa-ice-cream"></i>
        </div>
        <form className="search-container">
          <input
            className="search-input"
            type="search"
            placeholder="Find your manga here..."
            aria-label="Search"
          />
          <button type="submit" className="search-btn">
            <i class="fa-solid fa-magnifying-glass"></i>
          </button>
        </form>
      </div>
      <div className="nav">
        <a href="#home">Home</a>
        <div className="dropdown">
          <a href="#manga">Manga</a>
          <ArrowDown />
        </div>
        <a href="#about">About</a>
      </div>
    </header>
  );
}
