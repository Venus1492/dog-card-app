function Input({ className = "", ...props }) {
  return (
    <input
      className={`border border-gray-300 bg-white rounded-md px-3 py-2 ${className}`}
      {...props}
    />
  );
}

export default Input;