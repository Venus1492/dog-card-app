function Header({ title, favCount, children }) {
  return (
    <header className="flex flex-wrap justify-between gap-2 items-center">
      <h1 className="order-last w-full text-center md:order-none md:w-auto text-6xl p-4 font-extrabold text-[#333533]">{title}</h1>
      <h2 className="flex items-center justify-center gap-1">
        <span className="font-bold text-3xl text-[#FFD100]"> {favCount}</span> dogs favourited!
      </h2>
      {children}
    </header>
  )
}

export default Header