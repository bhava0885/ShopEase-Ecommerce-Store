// Shows 5 stars; filled stars depend on the rating value (props: rate, count)
function Rating({ rate, count }) {
  return (
    <div className="rating" title={`${rate} out of 5`}>
      <span className="stars" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={star <= Math.round(rate) ? "star filled" : "star"}>★</span>
        ))}
      </span>
      <span className="rating-text">{rate} {count !== undefined && `(${count})`}</span>
    </div>
  );
}

export default Rating;
