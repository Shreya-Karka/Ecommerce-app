import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import "../styles/Home.css";

const heroMessages = [
  "Free shipping on orders over $50",
  "Shop the latest tech gadgets",
  "Secure checkout and fast delivery",
];

const featuredProducts = [
  {
    id: 1,
    title: "Wireless Headphones",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
    rating: 4.5,
  },
  {
    id: 2,
    title: "Smart Watch",
    price: 149,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
    rating: 4.8,
  },
  {
    id: 3,
    title: "Bluetooth Speaker",
    price: 79,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80",
    rating: 4.3,
  },
];

const Home = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroMessages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <h1>Shop Smart. Live Better.</h1>
          <p className="hero-carousel">{heroMessages[index]}</p>

          <div className="hero-actions">
            <Link to="/products" className="primary-btn">
              Shop Now
            </Link>
            <Link to="/cart" className="secondary-btn">
              View Cart
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES - E-COMMERCE BENEFITS */}
      <section className="section">
        <div className="container grid-3">
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Free Shipping</h3>
            <p>
              Free delivery on all orders over $50. Fast and reliable shipping
              to your door.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure Payment</h3>
            <p>
              Your payment information is encrypted and secure. Shop with
              confidence.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">↩️</div>
            <h3>Easy Returns</h3>
            <p>
              30-day return policy. Not satisfied? Get your money back, no
              questions asked.
            </p>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section alt">
        <div className="container">
          <h2>Why Shop With Us?</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <span className="benefit-icon">✓</span>
              <span>Authentic Products Only</span>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">✓</span>
              <span>Best Price Guarantee</span>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">✓</span>
              <span>24/7 Customer Support</span>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">✓</span>
              <span>1-Year Warranty</span>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section">
        <div className="container">
          <h2>Shop by Category</h2>
          <div className="category-grid">
            <Link to="/products" className="category-card">
              <span className="category-icon">🎧</span>
              <span>Audio</span>
            </Link>
            <Link to="/products" className="category-card">
              <span className="category-icon">⌚</span>
              <span>Wearables</span>
            </Link>
            <Link to="/products" className="category-card">
              <span className="category-icon">💻</span>
              <span>Electronics</span>
            </Link>
            <Link to="/products" className="category-card">
              <span className="category-icon">🎒</span>
              <span>Accessories</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="section alt">
        <div className="container">
          <div className="section-header">
            <h2>Best Sellers</h2>
            <Link to="/products">View all →</Link>
          </div>

          <div className="featured-grid">
            {featuredProducts.map((p) => (
              <ProductCard
                key={p.id}
                id={p.id}
                title={p.title}
                price={p.price}
                image={p.image}
                rating={p.rating}
              />
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="container">
          <h2>What Our Customers Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-rating">⭐⭐⭐⭐⭐</div>
              <p>
                "Great quality products and fast shipping! Highly recommend this
                store."
              </p>
              <p className="testimonial-author">- Sarah M.</p>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-rating">⭐⭐⭐⭐⭐</div>
              <p>
                "Amazing customer service. They helped me find exactly what I
                needed."
              </p>
              <p className="testimonial-author">- John D.</p>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-rating">⭐⭐⭐⭐⭐</div>
              <p>
                "Best prices I've found online. The products arrived in perfect
                condition."
              </p>
              <p className="testimonial-author">- Emily R.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Shop?</h2>
          <p>
            Discover our full collection of quality gadgets and electronics.
          </p>
          <Link to="/products" className="primary-btn">
            Browse Products
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
