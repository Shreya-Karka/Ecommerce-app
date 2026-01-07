import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { getProductById } from "../utils/productsData";
import "../styles/ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const product = getProductById(Number(id));

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product not found</h2>
        <button className="primary-btn" onClick={() => navigate("/products")}>
          Back to Products
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
      });
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="product-details-page">
      <button className="back-btn" onClick={() => navigate("/products")}>
        ← Back to Products
      </button>

      <div className="product-details-container">
        {/* IMAGE */}
        <div className="product-image">
          <img src={product.image} alt={product.title} />
        </div>

        {/* INFO */}
        <div className="product-info">
          <div className="product-category">{product.category}</div>
          <h1>{product.title}</h1>

          {product.rating && (
            <div className="product-rating">
              <span className="stars">
                {"★".repeat(Math.floor(product.rating))}
                {product.rating % 1 !== 0 && "☆"}
                {"☆".repeat(5 - Math.ceil(product.rating))}
              </span>
              <span className="rating-value">{product.rating} out of 5</span>
            </div>
          )}

          <p className="price">${product.price.toFixed(2)}</p>

          <p className="description">{product.description}</p>

          <div className="quantity-selector">
            <label>Quantity:</label>
            <div className="quantity-controls">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(10, quantity + 1))}
                disabled={quantity >= 10}
              >
                +
              </button>
            </div>
          </div>

          <button
            className={`primary-btn add-to-cart-btn ${
              addedToCart ? "added" : ""
            }`}
            onClick={handleAddToCart}
          >
            {addedToCart ? "✓ Added to Cart!" : "Add to Cart"}
          </button>

          {product.features && (
            <div className="features">
              <h3>Key Features</h3>
              <ul>
                {product.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
