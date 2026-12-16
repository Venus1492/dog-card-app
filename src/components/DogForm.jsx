import { useState } from "react"
import { buttonClass } from '../styles'

function DogForm({ onAddDog }) {
  const [breed, setBreed] = useState("")
  const [image, setImage] = useState("")

  function handleSubmit(e) {
    e.preventDefault()
    onAddDog({ id: Date.now(), breed: breed, image: image })
    setBreed("")
    setImage("")
  }
  return (
    <form className="flex flex-col gap-3 w-full max-w-sm p-4 " onSubmit={handleSubmit}>
      <input
        className="border border-gray-300 bg-white rounded-md px-3"
        type="text"
        value={breed}
        placeholder="Breed"
        onChange={(e) => setBreed(e.target.value)} />

      <input
        className="border border-gray-300 bg-white rounded-md px-3"
        type="url"
        value={image}
        placeholder="Image URL"
        onChange={(e) => setImage(e.target.value)} />

      <button className={buttonClass} type="submit">Add Dog</button>
    </form>
  )
}



export default DogForm