import React, { useEffect, useState, useRef } from "react";
import Card from "../Card/Card";
import Pagination from "../Pagination/Pagination";
import styles from "./Breweries.module.css";

const Breweries = ({ onSelectBrewery, filter, onFilterChange }) => {
  const [breweries, setBreweries] = useState([]);
  const [filteredBreweries, setFilteredBreweries] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;
  const cardRefs = useRef([]);

  useEffect(() => {
    const fetchBreweries = async () => {
      try {
        const response = await fetch(
          `https://api.openbrewerydb.org/v1/breweries?per_page=50`
        );
        const data = await response.json();
        setBreweries(data);
      } catch (error) {
        console.error("Error fetching breweries:", error);
      }
    };

    fetchBreweries();
  }, []);

  useEffect(() => {
    setFilteredBreweries(
      breweries.filter((brewery) => brewery.brewery_type === filter)
    );
    setCurrentPage(1);
  }, [filter, breweries]);

  const totalPages = Math.ceil(filteredBreweries.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentBreweries = filteredBreweries.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  cardRefs.current = [];

  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);
  const handleFilterChange = (event) => onFilterChange(event.target.value);

  const handleKeyDown = (event, brewery, index) => {
    if (event.key === "Enter") {
      onSelectBrewery(brewery);
      return;
    }

    const cardCount = currentBreweries.length;
    let nextIndex;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      nextIndex = (index + 1) % cardCount;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      nextIndex = (index - 1 + cardCount) % cardCount;
    } else {
      return;
    }

    cardRefs.current[nextIndex]?.focus();
  };

  return (
    <div className={styles.breweriesContainer}>
      <div className={styles.filterContainer}>
        <label htmlFor="brewery-filter">Filter:</label>
        <select
          id="brewery-filter"
          value={filter}
          onChange={handleFilterChange}
        >
          <option value="micro">micro</option>
          <option value="nano">nano</option>
          <option value="regional">regional</option>
          <option value="brewpub">brewpub</option>
          <option value="large">large</option>
          <option value="planning">planning</option>
          <option value="bar">bar</option>
          <option value="contract">contract</option>
          <option value="proprietor">proprietor</option>
          <option value="closed">closed</option>
        </select>
      </div>

      <div className={styles.cardGrid}>
        {currentBreweries.map((brewery, index) => (
          <Card
            key={brewery.id}
            ref={(el) => (cardRefs.current[index] = el)}
            brewery={brewery}
            onSelectBrewery={onSelectBrewery}
            onKeyDown={(e) => handleKeyDown(e, brewery, index)}
          />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default Breweries;
