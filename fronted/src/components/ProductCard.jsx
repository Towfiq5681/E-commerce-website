import React from 'react';
import './ProductCard.css';

// We pass product data in as 'props'
function ProductCard({ img, title, price, tag }) {
  return (
    <div className="row">
      <img 
        src={img} 
        alt={title}
        onError={(e) => {
          console.error('Image failed to load:', img);
          e.target.src = '/Images/placeholder.png';
        }}
      />
      {/* Only show the tag if it exists */}
      {tag && (
        <div className="product-text">
          <h5>{tag}</h5>
        </div>
      )}
      <div className="heart-icon">
        <i className="bx bx-heart"></i>
      </div>
      <div className="ratting">
        <i className="bx bxs-star"></i>
        <i className="bx bxs-star"></i>
        <i className="bx bxs-star"></i>
        <i className="bx bxs-star"></i>
        <i className="bx bxs-star-half"></i>
      </div>
      <div className="price">
        <h4>{title}</h4>
        <p>{price}</p>
      </div>
    </div>
  );
}

export default ProductCard;