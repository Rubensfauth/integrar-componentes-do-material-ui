import React from "react";
import Image from "../../atoms/Image/Image";
import ProductHeader from "../../molecules/ProductHeader/ProductHeader";
import PriceSection from "../../molecules/PriceSection/PriceSection";
import styles from "./ProductCard.module.css";

const ProductCard = ({ product, onBuyClick }) => {
  const handleBuyClick = () => {
    onBuyClick?.(product);
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image src={product.image} alt={product.title} />
      </div>
      <ProductHeader title={product.title} description={product.description} />
      <PriceSection price={product.price} onBuyClick={handleBuyClick} />
    </div>
  );
};

export default ProductCard;
