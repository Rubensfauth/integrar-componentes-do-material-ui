import React from "react";
import styles from "./Text.module.css";

const Text = ({
  children,
  variant = "body",
  as: Component = "span",
  className = "",
}) => (
  <Component className={`${styles[variant]} ${className}`}>
    {children}
  </Component>
);

export default Text;
