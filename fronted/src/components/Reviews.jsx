import React from 'react';
import './Reviews.css';

function Reviews() {
  const reviewsData = [
    {
      id: 1,
      image: '/Images/p1.jpeg',
      review: 'The clothes are so of fine texture Love the Product so much Highly Recommend it.',
      name: 'Sufiya Ansari',
      role: 'Student'
    },
    {
      id: 2,
      image: '/Images/p2.jpg',
      review: 'Ordered the Earings and it was great choice love it The price was reasonable too Highly Recommend it.',
      name: 'Aditya',
      role: 'Student'
    },
    {
      id: 3,
      image: '/Images/p3.jpg',
      review: 'Amazing handmade products with excellent quality. The craftsmanship is outstanding and delivery was quick. Highly Recommend it.',
      name: 'Priya Sharma',
      role: 'Student'
    }
  ];

  return (
    <section className="client-reviews">
      <div className="reviews-1">
        <h3>Client Reviews</h3>
      </div>
      <br /><br />
      <div className="reviews-2">
        {reviewsData.map((review) => (
          <div key={review.id} className="reviews">
            <div className="review-image-container">
              <img src={review.image} alt={review.name} />
            </div>
            <div className="review-content">
              <p className="review-text">{review.review}</p>
              <h2>{review.name}</h2>
              <p className="review-role">{review.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;