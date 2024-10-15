import { useState } from "react";
import ArrowDown from "../arrow-down/page";
import Link from "next/link";

export default function Header() {

  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e) =>  {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/searchResults?query=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header>
      <div className="logo-search-container">
        <div id="home" className="logo">
          <a href="#home">Manga'S</a>
          <i class="fa-duotone fa-solid fa-ice-cream"></i>
        </div>
        <form className="search-container" onSubmit={handleSearchSubmit}>
          <input
            className="search-input"
            type="search"
            placeholder="Find your manga here..."
            aria-label="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="search-btn">
            <i class="fa-solid fa-magnifying-glass"></i>
          </button>
        </form>
      </div>
      <div className="nav">
        <Link href="/">Home</Link>
        <div className="dropdown">
          <a href="#manga">Manga</a>
          <ArrowDown />
        </div>
        <Link href="/about">About</Link>
      </div>
    </header>
  );
}