function Card({ children }) {
  return (
    <div
      style={{
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 2)",
        marginBottom: "20px",
      }}
    >
      {children}
    </div>
  );
}

export default Card;
