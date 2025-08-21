import React from "react";
import Text from "../../atoms/Text/Text";
import styles from "./ProductHeader.module.css";

const ProductHeader = ({ title, description }) => (
  <div className={styles.header}>
    <Text variant="title" as="h3">
      {title}
    </Text>
    <Text variant="body" as="p">
      {description}
    </Text>
  </div>
);

export default ProductHeader;
