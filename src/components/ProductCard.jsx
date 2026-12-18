import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-icon">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-info">
        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>
        <p>{product.description}</p>

        <Link to={`/detail/${product.id}`} className="detail-button">
          Lihat Detail →
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;