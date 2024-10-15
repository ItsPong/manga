import { useEffect, useState, useCallback } from "react";
import ArrowDown from "../arrow-down/page";
import { FaBars, FaTimes } from "react-icons/fa";
import Link from "next/link";

export default function Header() {
  const [mangaList, setMangaList] = useState([]);
  const [input, setInput] = useState("");
  const [filteredMangaList, setFilteredMangaList] = useState([]);
  const [dropdownActive, setDropdownActive] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  useEffect(() => {
    const fetchMangaData = async () => {
      try {
        const response = await fetch("/api/manga");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setMangaList(data);
      } catch (error) {
        console.error("Error fetching manga data:", error);
      }
    };

    fetchMangaData();
  }, []);

  useEffect(() => {
    const filtered = mangaList.filter(
      (manga) =>
        manga.title && manga.title.toLowerCase().includes(input.toLowerCase())
    );
    setFilteredMangaList(filtered);
    setSelectedIndex(-1);
  }, [input, mangaList]);

  const handleDropdownToggle = () => {
    setDropdownActive(!dropdownActive);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === "ArrowDown") {
        setSelectedIndex((prevIndex) =>
          prevIndex < filteredMangaList.length - 1 ? prevIndex + 1 : prevIndex
        );
        event.preventDefault();
      } else if (event.key === "ArrowUp") {
        setSelectedIndex((prevIndex) =>
          prevIndex > 0 ? prevIndex - 1 : prevIndex
        );
        event.preventDefault();
      } else if (event.key === "Enter") {
          if (selectedIndex >= 0) {
            const selectedManga = filteredMangaList[selectedIndex];
            window.location.href = `/manga/${selectedManga.slug}`;
          } else {
            if(input.trim()) {
              window.location.href = `/search-results?query=${encodeURIComponent(input)}`;
            }
          }
      }
    },
    [filteredMangaList, selectedIndex]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyDown]);

  return (
    <header>
      <div className="logo-search-container">
        <div id="home" className="logo">
          <Link href="/">Manga'S</Link>
          <i className="fa-duotone fa-solid fa-ice-cream"></i>
        </div>
        <form className="search-container" onSubmit={(e) => e.preventDefault()}>
          <input
            className="search-input"
            type="search"
            placeholder="Find your manga here..."
            aria-label="Search"
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="search-btn">
            <i className="fa-solid fa-magnifying-glass"></i>
          </button>
        </form>
      </div>
      <div className="nav">
        <Link href="/">Home</Link>
        <div className="dropdown" onClick={handleDropdownToggle}>
          <a>Manga</a>
          <ArrowDown />
        </div>
        <div className={`dropdown-content ${dropdownActive ? "active" : ""}`}>
          <Link href="/#top-manga">
            <div className="dropdown-item">Top Manga</div>
          </Link>
          <Link href="/#daftar-manga">
            <div className="dropdown-item">Daftar Manga</div>
          </Link>
        </div>
        <Link href="/about">About</Link>
      </div>

      <div className={`menu-mini header ${isOpen ? "expanded" : "collapsed"} `}>
        <button
          onClick={toggleMenu}
          aria-label="Toggle Menu"
          className="menu-toggle">
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
        {isOpen && (
          <nav>
            <ul>
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/#top-manga">Top Manga</a>
              </li>
              <li>
                <a href="/#daftar-manga">Daftar Manga</a>
              </li>
              <li>
                <a href="/about">About</a>
              </li>
            </ul>
          </nav>
        )}
      </div>

      {input && (
        <div
          className={`filtered-manga-list ${
            filteredMangaList.length > 0 ? "active" : ""
          }`}>
          {filteredMangaList.length > 0 ? (
            filteredMangaList.map((manga, index) => (
              <Link
                key={manga.slug}
                href={`/manga/${manga.slug}`}
                onMouseEnter={() => setSelectedIndex(index)}
                className={`manga-item ${
                  selectedIndex === index ? "highlight" : ""
                }`}>
                <h3>{manga.title}</h3>
              </Link>
            ))
          ) : (
            <div className="manga-item">
              <h3 style={{ padding: "0 10px" }}>No results found</h3>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
