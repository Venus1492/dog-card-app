const variants = {
  primary: "bg-blue-500 text-white hover:bg-blue-700",
  danger: "border border-red-700 text-red-700 hover:bg-red-700 hover:text-white",
  neutral: "border border-gray-700 hover:bg-gray-700 hover:text-white",
};

function Button({ variant = "primary", className = "", children, ...props }) {
  return (
    <button className={`px-3 py-1 rounded-md cursor-pointer ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

export default Button;