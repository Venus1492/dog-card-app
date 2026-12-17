import { useState } from "react"
import Button from "./Button.jsx"
import Input from "./Input.jsx"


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
      <Input
        required
        type="text"
        value={breed}
        placeholder="Breed"
        onChange={(e) => setBreed(e.target.value)} />

      <Input
        required
        type="url"
        value={image}
        placeholder="Image URL"
        onChange={(e) => setImage(e.target.value)} />

      <Button type="submit">Add Dog</Button>
    </form>
  )
}



export default DogForm