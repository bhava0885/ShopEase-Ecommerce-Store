import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import SearchBar from "../components/SearchBar.jsx";
import CategoryFilter from "../components/CategoryFilter.jsx";
import SortFilter from "../components/SortFilter.jsx";
import Loader from "../components/Loader.jsx";
import { TruckIcon, ShieldIcon, RefreshIcon, HeadsetIcon, ArrowRightIcon } from "../components/Icons.jsx";

const API_URL = "https://fakestoreapi.com";

const perks = [
  { icon: <TruckIcon />, title: "Free Shipping", text: "On every order" },
  { icon: <ShieldIcon />, title: "Secure Payments", text: "100% protected" },
  { icon: <RefreshIcon />, title: "Easy Returns", text: "30-day policy" },
  { icon: <HeadsetIcon />, title: "24/7 Support", text: "Always here to help" },
];

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [retryCount, setRetryCount] = useState(0); // changing this re-runs the fetch
  const { pathname } = useLocation();

  // Fetch products and categories when the page loads (or when the user clicks Try Again)
  useEffect(() => {
    let ignore = false; // avoids updating state if the component was removed

    async function loadData() {
      setLoading(true);
      setError("");
      try {
        const [productRes, categoryRes] = await Promise.all([
          fetch(`${API_URL}/products`),
          fetch(`${API_URL}/products/categories`),
        ]);
        if (!productRes.ok || !categoryRes.ok) throw new Error("Server error");
        const productData = await productRes.json();
        const categoryData = await categoryRes.json();
        if (!ignore) {
          setProducts(productData);
          setCategories(categoryData);
        }
      } catch {
        if (!ignore) setError("We could not load the products. Please check your internet connection and try again.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadData();
    return () => { ignore = true; };
  }, [retryCount]);

  // The /products link scrolls straight to the product grid
  useEffect(() => {
    if (pathname === "/products") {
      document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
    }
  }, [pathname]);

  // Filter by search + category, then sort by price
  let visibleProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(search.trim().toLowerCase());
    const matchesCategory = category === "all" || product.category === category;
    return matchesSearch && matchesCategory;
  });
  if (sort === "low") visibleProducts = [...visibleProducts].sort((a, b) => a.price - b.price);
  if (sort === "high") visibleProducts = [...visibleProducts].sort((a, b) => b.price - a.price);

  function resetFilters() {
    setSearch("");
    setCategory("all");
    setSort("default");
  }

  function scrollToProducts() {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <span className="hero-tag">New season · Up to 40% off</span>
            <h1>Discover products you will <em>love</em>.</h1>
            <p>Fashion, jewellery and electronics curated for you, delivered to your door with free shipping.</p>
            <div className="hero-buttons">
              <button className="btn btn-accent btn-lg" onClick={scrollToProducts}>Shop Now <ArrowRightIcon /></button>
              <Link to="/cart" className="btn btn-light btn-lg">View Cart</Link>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            {products.slice(0, 3).map((product, index) => (
              <div className={`hero-card hero-card-${index + 1}`} key={product.id}>
                <img src={product.image} alt="" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container perks">
        {perks.map((perk) => (
          <div className="perk" key={perk.title}>
            <span className="perk-icon">{perk.icon}</span>
            <div><strong>{perk.title}</strong><small>{perk.text}</small></div>
          </div>
        ))}
      </section>

      <section className="container section" id="products">
        <div className="section-head">
          <h2>Our Products</h2>
          {!loading && !error && <span className="result-count">{visibleProducts.length} items</span>}
        </div>

        <div className="toolbar">
          <SearchBar value={search} onChange={setSearch} />
          <CategoryFilter categories={categories} value={category} onChange={setCategory} />
          <SortFilter value={sort} onChange={setSort} />
        </div>

        {loading && <Loader variant="grid" />}

        {error && (
          <div className="state-box">
            <div className="state-emoji">😕</div>
            <h3>Something went wrong</h3>
            <p>{error}</p>
            <button className="btn btn-primary" onClick={() => setRetryCount(retryCount + 1)}>Try Again</button>
          </div>
        )}

        {!loading && !error && visibleProducts.length === 0 && (
          <div className="state-box">
            <div className="state-emoji">🔍</div>
            <h3>No products found</h3>
            <p>We couldn't find anything matching your search or filter.</p>
            <button className="btn btn-primary" onClick={resetFilters}>Clear Filters</button>
          </div>
        )}

        {!loading && !error && visibleProducts.length > 0 && (
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default Home;
