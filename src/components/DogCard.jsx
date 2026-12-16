import { useState } from "react"
import { buttonClass } from '../styles'



function DogCard({ breed, image, onToggleFavourite, isFavourite, onRemoveDog }) {
  const [likes, setLikes] = useState(0)


  return (
    <div className={`bg-white border-2 p-4 rounded-xl shadow-md ${isFavourite ? "border-yellow-400" : "border-gray-200"}`}>
      < h2 className="text-xl font-bold text-gray-800 text-center mb-3"> {breed}</h2 >
      <img src={image} alt={breed} className="w-full h-68 object-cover rounded-md" />

      <div className="flex flex-wrap justify-between gap-2 items-center mt-4">
        <button className={buttonClass} onClick={() => setLikes(likes + 1)}>
          ❤️ {likes}
        </button>
        <button className={buttonClass} onClick={onToggleFavourite}>
          {isFavourite ? "★ Favourited" : "☆ Favourite"}
        </button>
        <button className={buttonClass} onClick={() => {
          setLikes(0)
          if (isFavourite) onToggleFavourite()
        }}>
          Reset
        </button>
        <button className="border border-red-700 bg-white text-red-700 hover:bg-red-100 px-3 py-1 rounded-md cursor-pointer whitespace-nowrap w-full transition-colors" onClick={onRemoveDog}>
          Delete dog
        </button>
      </div>
    </div >
  )
}

export default DogCard