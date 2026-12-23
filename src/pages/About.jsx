import Card from "../components/Card.jsx"

function About() {

  return (
    <Card className="max-w-xl mx-auto border-[#D6D6D6] m-15">
      <h2 className="text-xl font-bold text-[#333533] text-center mb-3">About</h2>
      <p className="mb-3">
        <span className="order-last w-full text-center md:order-none md:w-auto text-1xl p-1 font-extrabold text-[#333533]">Top <span className=" underline decoration-wavy decoration-[#FFD100] decoration-1.5 underline-offset-4">Dogs</span></span>
        is a small gallery made for dog lovers, where you can add dogs, like them,
        mark favourites and view each one on its own page.
      </p>

      <p>Built with React, Vite, Tailwind CSS and the Dog CEO API.</p>
      <h3 className="text-lg font-bold text-[#333533] mt-4 mb-2">How to use</h3>
      <ol className="list-decimal pl-5 space-y-1">
        <li>Add a dog with the form:
          paste an image address (right-click a photo, then Copy Image Address)</li>
        <li>Press "Add random dog" to add a dog from Dog CEO API</li>
        <li>The Pick a breed function shows a random image taken from Dog CEO API of chosen breed. </li>

        <li>Press ❤️ to like a dog.</li>
        <li>Press ☆ Favourite to mark it. Press again to remove it.</li>
        <li>Press Reset to clear a dog's likes.</li>
        <li>Click a dog's picture to open its own page.</li>
        <li>Press Delete dog to remove it.</li>
      </ol>

    </Card>

  )
}

export default About