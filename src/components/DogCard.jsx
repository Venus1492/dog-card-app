import { useState } from "react"
import Button from "./Button.jsx"
import Card from "./Card.jsx"


function DogCard({ breed, image, onToggleFavourite, isFavourite, onRemoveDog }) {
  const [likes, setLikes] = useState(0)


  return (
    <Card className={` ${isFavourite ? "border-yellow-400" : "border-[#D6D6D6]"}`}>
      < h2 className="text-xl font-bold text-[#333533] text-center mb-3"> {breed}</h2 >
      {image && <img src={image} alt={breed} className="w-full h-68 object-cover rounded-md" />}

      <div className="flex flex-wrap justify-between gap-2 items-center mt-4">
        <Button onClick={() => setLikes(likes + 1)}>
          ❤️ {likes}
        </Button>
        <Button onClick={onToggleFavourite}>
          {isFavourite ? "★ Favourited" : "☆ Favourite"}
        </Button>
        <Button variant="neutral" onClick={() => {
          setLikes(0)
          if (isFavourite) onToggleFavourite()
        }}>
          Reset
        </Button>
        <Button variant="danger" className="w-full" onClick={onRemoveDog}>
          Delete dog
        </Button>
      </div>
    </Card >
  )
}

export default DogCard