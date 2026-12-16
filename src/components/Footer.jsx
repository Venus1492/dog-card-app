function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer>
      <p>© {year} Dog Gallery. Images from Dog CEO.</p>
    </footer>
  )
}

export default Footer