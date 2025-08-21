import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import ProductCard from "./components/organisms/ProductCard/ProductCard";
import styles from "./App.module.css";

const sampleProducts = [
  {
    id: 1,
    title: "Smartphone Galaxy Pro",
    description:
      "Um smartphone moderno com câmera de alta resolução, processador rápido e bateria de longa duração. Ideal para fotos, vídeos e produtividade.",
    price: "1.299,90",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
  },
  {
    id: 2,
    title: "Laptop Ultrabook",
    description:
      "Laptop fino e leve com processador de última geração, ideal para trabalho e estudos. Inclui SSD rápido e tela Full HD.",
    price: "2.499,90",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
  },
  {
    id: 3,
    title: "Fones Bluetooth",
    description:
      "Fones de ouvido sem fio com cancelamento de ruído ativo, bateria de longa duração e qualidade de som premium.",
    price: "399,90",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
  },
  {
    id: 4,
    title: "Smartwatch Sport",
    description:
      "Relógio inteligente resistente à água com GPS integrado, monitor cardíaco preciso e mais de 50 modalidades esportivas para todos os tipos de treino.",
    price: "899,90",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
  },
  {
    id: 5,
    title: "Câmera DSLR Pro",
    description:
      "Câmera profissional com sensor full-frame, lente versátil e recursos avançados para fotografia e vídeos em alta qualidade.",
    price: "3.299,90",
    image:
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=300&fit=crop",
  },
  {
    id: 6,
    title: "Tablet Ultra",
    description:
      "Tablet premium com tela de alta resolução, processador potente e suporte à caneta digital. Perfeito para criatividade e produtividade.",
    price: "1.899,90",
    image:
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=300&fit=crop",
  },
];

const handleBuy = (product) => {
  alert(`Produto "${product.title}" adicionado ao carrinho!`);
};

const App = () => (
  <div className={styles.appBg}>
    <AppBar position="static" color="success" elevation={2}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          TechStore
        </Typography>
      </Toolbar>
    </AppBar>
    <main>
      <div className={styles.cardsWrapper}>
        {sampleProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onBuyClick={handleBuy}
          />
        ))}
      </div>
    </main>
    <footer className={styles.footer}>
      💻 Desenvolvido com React + Material UI | Atomic Design
    </footer>
  </div>
);

export default App;
