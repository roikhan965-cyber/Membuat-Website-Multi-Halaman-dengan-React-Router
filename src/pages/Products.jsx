import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { products as productData } from "../data/products";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(productData);
  }, []);

  return (
    <section className="products-page">
      <div className="section-heading">
        <span className="hero-badge">Koleksi Apple</span>
        <h1>Produk Apple Terbaru</h1>
        <p>
          Pilihan iPhone, Mac, dan Apple Watch
          untuk kebutuhan digitalmu.
        </p>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}

export default Products;