import React from "react";
import styles from "./Marquee.module.css";

const Marquee = ({ text }) => {
  return (
    <div className={styles.marqueeContainer}>
      <p className={styles.marqueeText}>{text}</p>
    </div>
  );
};

export default Marquee;
