import { Link } from "react-router-dom";
import { useState } from "react";
import "../styles/ProductCard.css";

interface ProductCardProps {
  id: number;
  title: string;
  price: number;
  image: string;
  rating?: number;
}

const ProductCard = ({ id, title, price, image, rating }: ProductCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <Link to={`/products/${id}`} className="product-card-link">
      <div className="product-card">
        <div className="product-image-container">
          {!imageLoaded && !imageError && (
            <div className="image-skeleton"></div>
          )}
          {imageError ? (
            <div className="product-image-placeholder">No Image</div>
          ) : (
            <img
              src={image}
              alt={title}
              className={`product-image ${imageLoaded ? "loaded" : ""}`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
            />
          )}
        </div>
        <div className="product-info">
          <h3>{title}</h3>
          {rating && (
            <div className="rating">
              <span className="stars">
                {"★".repeat(Math.floor(rating))}
                {rating % 1 !== 0 && "☆"}
                {"☆".repeat(5 - Math.ceil(rating))}
              </span>
              <span className="rating-value">{rating}</span>
            </div>
          )}
          <p className="price">${price.toFixed(2)}</p>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
