function Card({ children, className = "", ...props }) {
  return (
    <div

      className={`bg-white border-2 p-4 rounded-xl shadow-md ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card