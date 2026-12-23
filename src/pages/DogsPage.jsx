import { useParams } from "react-router"

function DogsPage({ dogs }) {

  const { id } = useParams()
  const dog = dogs.find((d) => String(d.id) === id)
  if (!dog) return "Dog not found"
  return (
    <div>
      <h2>{dog.breed}</h2>
      <img src={dog.image} alt={dog.breed} />
    </div>
  )
}

export default DogsPage