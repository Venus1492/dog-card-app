const variants = {
  primary: "bg-[#333533] text-[#FFD100] hover:bg-[#FFD100] hover:text-[#333533]",
  danger: "border border-red-700 text-red-700 hover:bg-red-700 hover:text-white",
  neutral: "border border-gray-700 hover:bg-gray-700 hover:text-white",
  burst: "bg-[#FFD100] text-[#333533] font-bold hover:bg-[#333533] hover:text-[#FFD100] [clip-path:polygon(0%_50%,10%_32%,4%_6%,22%_18%,34%_0%,47%_16%,62%_0%,72%_18%,95%_6%,89%_32%,100%_50%,89%_68%,96%_94%,74%_82%,64%_100%,50%_84%,36%_100%,25%_82%,5%_94%,11%_68%)]",
};

const sizes = {
  md: "px-4 py-1",
  sm: "px-2 py-0.5 text-sm",
  lg: "px-10 py-6 text-lg",
}

function Button({ size = "md", variant = "primary", className = "", children, ...props }) {
  return (
    <button className={`rounded-md cursor-pointer ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

export default Button;