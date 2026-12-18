
import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";

function Detail() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="detail-page">
        <h1>Produk Tidak Ditemukan</h1>
        <Link to="/products" className="detail-button">
          Kembali ke Produk
        </Link>
      </div>
    );
  }

  return (
    <section className="detail-page">
      <div className="detail-card">

        <div className="detail-image">
          <img
            src={product.image}
            alt={product.name}
          />
        </div>

        <div className="detail-content">
          <span className="product-category">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          <p>{product.description}</p>

          <h3>Spesifikasi Produk</h3>
          <p>{product.specification}</p>

          <h2>Mulai dari {product.price}</h2>

          <p className="price-note">
            Harga acuan dari peritel resmi Apple di Indonesia
            dan dapat berubah sewaktu-waktu.
          </p>

          <Link to="/products" className="detail-button">
            ← Kembali ke Produk
          </Link>
        </div>

      </div>
    </section>
  );
}

export default Detail;
