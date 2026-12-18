
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>

      <h2>Oops! Halaman Tidak Ditemukan</h2>

      <p>
        Maaf, halaman yang kamu cari tidak tersedia
        atau mungkin sudah dipindahkan.
      </p>

      <Link to="/" className="detail-button">
        Kembali ke Home
      </Link>
    </section>
  );
}

export default NotFound;
