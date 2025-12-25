function Card({ onClick, isFlipped, isMatch, image }) {
  return (
    <div
      onClick={onClick} //index is like an ID
      className={`img ${isFlipped ? "flipped" : ""}`}
    >
      <img src={image} alt="" />
    </div>
  );
}

export default Card;
