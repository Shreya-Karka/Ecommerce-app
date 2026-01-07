import { useState } from "react";
import ProductCard from "../components/ProductCard";
import "../styles/Products.css";

const allProducts = [
  {
    id: 1,
    title: "Wireless Headphones",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
    category: "Electronics",
    rating: 4.5,
  },
  {
    id: 2,
    title: "Smart Watch",
    price: 149,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
    category: "Wearables",
    rating: 4.8,
  },
  {
    id: 3,
    title: "Bluetooth Speaker",
    price: 79,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80",
    category: "Audio",
    rating: 4.3,
  },
  {
    id: 4,
    title: "Noise Cancelling Earbuds",
    price: 129,
    image:
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80",
    category: "Audio",
    rating: 4.7,
  },
  {
    id: 5,
    title: "Fitness Tracker",
    price: 59,
    image:
      "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&q=80",
    category: "Wearables",
    rating: 4.4,
  },
  {
    id: 6,
    title: "Portable Charger",
    price: 39,
    image:
      "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&q=80",
    category: "Accessories",
    rating: 4.2,
  },
  {
    id: 7,
    title: "Laptop Stand",
    price: 45,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80",
    category: "Accessories",
    rating: 4.6,
  },
  {
    id: 8,
    title: "Mechanical Keyboard",
    price: 119,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80",
    category: "Electronics",
    rating: 4.9,
  },
  {
    id: 9,
    title: "Wireless Mouse",
    price: 49,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&q=80",
    category: "Electronics",
    rating: 4.1,
  },
];

const Products = () => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const handleCategoryChange = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handlePriceRangeChange = (range: string) => {
    setSelectedPriceRange((prev) =>
      prev.includes(range) ? prev.filter((r) => r !== range) : [...prev, range]
    );
  };

  const filterProducts = () => {
    let filtered = allProducts;

    // Filter by search
    if (searchQuery) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((p) =>
        selectedCategories.includes(p.category)
      );
    }

    // Filter by price range
    if (selectedPriceRange.length > 0) {
      filtered = filtered.filter((p) => {
        if (selectedPriceRange.includes("under50") && p.price < 50) return true;
        if (
          selectedPriceRange.includes("50to100") &&
          p.price >= 50 &&
          p.price <= 100
        )
          return true;
        if (selectedPriceRange.includes("over100") && p.price > 100)
          return true;
        return false;
      });
    }

    // Sort products
    if (sortBy === "price-low") {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      filtered = [...filtered].sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  };

  const filteredProducts = filterProducts();

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>All Products</h1>
        <div className="products-controls">
          <input
            type="text"
            placeholder="Search products..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="products-container">
        {/* FILTERS */}
        <aside className="filters">
          <h3>Filters</h3>

          <div className="filter-group">
            <h4>Category</h4>
            <label>
              <input
                type="checkbox"
                checked={selectedCategories.includes("Electronics")}
                onChange={() => handleCategoryChange("Electronics")}
              />
              Electronics
            </label>
            <label>
              <input
                type="checkbox"
                checked={selectedCategories.includes("Wearables")}
                onChange={() => handleCategoryChange("Wearables")}
              />
              Wearables
            </label>
            <label>
              <input
                type="checkbox"
                checked={selectedCategories.includes("Accessories")}
                onChange={() => handleCategoryChange("Accessories")}
              />
              Accessories
            </label>
            <label>
              <input
                type="checkbox"
                checked={selectedCategories.includes("Audio")}
                onChange={() => handleCategoryChange("Audio")}
              />
              Audio
            </label>
          </div>

          <div className="filter-group">
            <h4>Price</h4>
            <label>
              <input
                type="checkbox"
                checked={selectedPriceRange.includes("under50")}
                onChange={() => handlePriceRangeChange("under50")}
              />
              Under $50
            </label>
            <label>
              <input
                type="checkbox"
                checked={selectedPriceRange.includes("50to100")}
                onChange={() => handlePriceRangeChange("50to100")}
              />
              $50 – $100
            </label>
            <label>
              <input
                type="checkbox"
                checked={selectedPriceRange.includes("over100")}
                onChange={() => handlePriceRangeChange("over100")}
              />
              $100+
            </label>
          </div>

          {(selectedCategories.length > 0 || selectedPriceRange.length > 0) && (
            <button
              className="clear-filters"
              onClick={() => {
                setSelectedCategories([]);
                setSelectedPriceRange([]);
              }}
            >
              Clear Filters
            </button>
          )}
        </aside>

        {/* PRODUCT LIST */}
        <section className="product-list">
          <p className="results-count">
            {filteredProducts.length} products found
          </p>

          {filteredProducts.length === 0 ? (
            <div className="no-results">
              <p>No products found matching your criteria.</p>
              <button
                className="primary-btn"
                onClick={() => {
                  setSelectedCategories([]);
                  setSelectedPriceRange([]);
                  setSearchQuery("");
                }}
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  title={product.title}
                  price={product.price}
                  image={product.image}
                  rating={product.rating}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Products;
