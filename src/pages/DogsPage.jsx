import { useParams } from "react-router"
import Card from "../components/Card.jsx"

function DogsPage({ dogs, isFavourite }) {

  const { id } = useParams()
  const dog = dogs.find((d) => String(d.id) === id)
  if (!dog) return "Dog not found"
  return (

    <Card className="max-w-xl mx-auto border-[#D6D6D6] m-15">
      <h2 className="text-xl font-bold text-[#333533] text-center mb-3">{dog.breed}</h2>
      <img src={dog.image} alt={dog.breed} className="w-full rounded-md" />
    </Card>
  )
}

export default DogsPage