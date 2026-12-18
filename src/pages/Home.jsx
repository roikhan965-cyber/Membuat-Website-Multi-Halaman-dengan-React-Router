
function Home() {
  return (
    <section className="home-page">
      <div className="hero">
        <span className="hero-badge">
           Your Apple, Your Lifestyle
        </span>

        <h1>
          Temukan Apple <br />
          <span>Terbaik Untukmu.</span>
        </h1>

        <p>
          Jelajahi berbagai produk Apple seperti iPhone, MacBook, dan Apple Watch yang dirancang untuk mendukung produktivitas dan gaya hidup modernmu.
        </p>

        <a href="/products" className="hero-button">
          Jelajahi Produk →
        </a>
      </div>

      <div className="home-features">
        <div>
          <h3> MODERN</h3>
          <p>Teknologi terbaru untuk kebutuhan sehari-hari.</p>
        </div>

        <div>
          <h3> BERKUALITAS</h3>
          <p>Pilihan produk dengan kualitas terbaik.</p>
        </div>

        <div>
          <h3> INFORMATIF</h3>
          <p>Informasi produk lengkap dan mudah dipahami.</p>
        </div>
      </div>
    </section>
  );
}

export default Home;
