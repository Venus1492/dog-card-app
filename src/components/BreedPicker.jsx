import { useState, useEffect } from "react"

function BreedPicker() {
  const [breed, setBreed] = useState("husky")
  const [image, setImage] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(`https://dog.ceo/api/breed/${breed}/images/random`)
        if (!response.ok) throw new Error(`Status: ${response.status}`)
        const data = await response.json()

        if (!ignore) {
          setImage(data.message)
        }
      } catch (err) {
        if (!ignore) setError(err.message)
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    load()
    return () => { ignore = true }
  }, [breed])

  return (
    <div className="flex flex-col items-center gap-3 p-10 bg-white border-2 border-gray-200 p-4 rounded-xl shadow-md max-w-108 mt-6 mb-6 mx-auto">
      <h3 className="text-xl font-bold text-gray-800 text-center mb-3">Pick a breed to see a photo</h3>
      <select
        className="w-full max-w-xs border border-gray-300 bg-gray-50 rounded-md px-3 py-2"
        value={breed}
        onChange={(e) => setBreed(e.target.value)}>
        <option value="husky">Husky</option>
        <option value="collie">Collie</option>
        <option value="poodle">Poodle</option>
        <option value="borzoi">Borzoi</option>
        <option value="terrier">Terrier</option>
        <option value="spaniel">Spaniel</option>
      </select>

      {image && <img className="w-full max-w-sm h-88 object-cover rounded-md" src={image} alt={breed} />}
      {error && <p className="text-red-600">{error}</p>}
      {loading && <p className="text-gray-500">Loading...</p>}
    </div >
  )

}


export default BreedPicker