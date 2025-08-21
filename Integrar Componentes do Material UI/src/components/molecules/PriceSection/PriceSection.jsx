import React from "react";
import Text from "../../atoms/Text/Text";
import Button from "@mui/material/Button";
import styles from "./PriceSection.module.css";

const PriceSection = ({ price, onBuyClick }) => (
  <div className={styles.section}>
    <div>
      <Text variant="price">R$ {price}</Text>
      <div className={styles.subtext}>à vista</div>
    </div>
    <Button variant="contained" color="success" onClick={onBuyClick}>
      Comprar
    </Button>
  </div>
);

export default PriceSection;
