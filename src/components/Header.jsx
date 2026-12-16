function Header({ title, favCount, children }) {
  return (
    <header className="flex flex-wrap justify-between gap-2 items-center">
      <h1 className="text-5xl font-extrabold text-gray-800 text-shadow-[3px_3px_0_var(--color-yellow-400)]">{title}</h1>
      <h2 className="w-fit mx-auto my-4 px-6 py-2 rounded-full bg-yellow-400 text-black-800 font-semibold shadow-sm" >{favCount} dogs favourited</h2>
      {children}
    </header>
  )
}

export default Header