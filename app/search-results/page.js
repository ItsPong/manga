"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "../element/header/page";
import Footer from "../element/footer/page";
import styles from "./search-results.module.css"

const SearchResults = () => {

  const [searchResults, setSearchResults] = useState([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [isSearching, setIsSearching] = useState(true);

  useEffect(() => {

    const fetchSearchResults = async () => {

        const urlParams = new URLSearchParams(window.location.search);
        const searchQuery = urlParams.get("query");
        setQuery(searchQuery || "");

        if (searchQuery) {
            const timeout = new Promise((_, reject) =>
            setTimeout(() => reject(new Error("Timeout")), 10000)
        
        );

        const fetchData = async () => {

            const response = await fetch(`https://api.mangadex.org/manga?title=${searchQuery}`);
            
            if (!response.ok) {
                throw new Error("Failed to fetch search results");
            }

            return await response.json();
        
        };

        try {

            const data = await Promise.race([fetchData(), timeout]);
            setSearchResults(data.data);
            setError("");

        } catch (error) {
            
            if (error.message === "Timeout") {
                setError("Error while searching results: Timeout exceeded.");
            } else {
                setError("Failed to fetch search results: " + error.message);
            }

        } finally {
          setIsSearching(false);
        
        }
      }
    };

    fetchSearchResults();
  }, []);

  return (
    <div className={styles.container}>
      <Header />
      <main className={styles.main}>
        <h1 className={styles.title}>Search Results</h1>
        {isSearching && <p className={styles.searchingText}>Still searching...</p>}
        {error && <p className={styles.error}>{error}</p>}
        {!isSearching && searchResults.length > 0 ? (
          <ul className={styles.resultsList}>
            {searchResults.map((manga) => (
              <li key={manga.id} className={styles.resultItem}>
                <Link href={`/manga/${manga.id}`} className={styles.resultLink}>
                  {manga.attributes.title.en || manga.attributes.title.ja}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          !isSearching && <p className={styles.noResults}>No results found for "{query}"</p>
        )}
      </main>
      <Footer />
    </div>
  );

};

export default SearchResults;
