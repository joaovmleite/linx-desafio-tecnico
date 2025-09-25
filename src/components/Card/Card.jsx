import React, { forwardRef } from "react";
import styles from "./Card.module.css";

const Card = forwardRef(({ brewery, onSelectBrewery, onKeyDown }, ref) => {
  return (
    <div
      ref={ref}
      className={styles.card}
      onClick={() => onSelectBrewery(brewery)}
      onKeyDown={onKeyDown}
      tabIndex="0"
      role="button"
      aria-pressed="false"
    >
      <div className={styles.cardContent}>
        <h3>{brewery.name}</h3>
        <p>
          {brewery.street}, {brewery.city}, {brewery.state} -{" "}
          {brewery.postal_code}
        </p>
        <p>{brewery.country}</p>
      </div>
      <div className={styles.cardFooter}>
        <span className={styles[brewery.brewery_type] || styles.micro}>
          {brewery.brewery_type}
        </span>
      </div>
    </div>
  );
});

export default Card;
