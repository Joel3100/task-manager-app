function Button({ children, onClick, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{ padding: "2px 10px", margin: "5px", cursor: "pointer" }}
    >
      {children}
    </button>
  );
}

export default Button;
