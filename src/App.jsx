import Header from "./components/Header.jsx"
import DogCard from "./components/DogCard.jsx"
import Footer from "./components/Footer.jsx"
import DogForm from "./components/DogForm.jsx"
import Clock from "./components/Clock.jsx"
import BreedPicker from "./components/BreedPicker.jsx"
import Button from "./components/Button.jsx"
import { Routes, Route, Link } from "react-router"
import About from "./pages/About.jsx"
import DogsPage from "./pages/DogsPage.jsx"
import NotFound from "./pages/NotFound.jsx"

import { useState } from "react"
import { useEffect } from "react"

const initialDogs = [
  { id: 1, breed: "Borzoi", image: "https://images.dog.ceo/breeds/borzoi/n02090622_7069.jpg" },
  { id: 2, breed: "Border Collie", image: "https://images.dog.ceo/breeds/collie-border/n02106166_1452.jpg" },
  { id: 3, breed: "Italian Greyhound", image: "https://images.dog.ceo/breeds/greyhound-italian/n02091032_774.jpg" },
  { id: 4, breed: "Tibetan Mastiff", image: "https://images.dog.ceo/breeds/mastiff-tibetan/n02108551_155.jpg" },
  { id: 5, breed: "English Setter", image: "https://images.dog.ceo/breeds/setter-english/n02100735_2375.jpg" },
  { id: 6, breed: "Corgi", image: "https://images.dog.ceo/breeds/corgi-cardigan/n02113186_741.jpg" },
]


function App() {
  const [dogs, setDogs] = useState(() => {
    const saved = localStorage.getItem("dogs")
    return saved ? JSON.parse(saved) : initialDogs
  })
  const [showClock, setShowClock] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)


  async function addRandomDog() {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('https://dog.ceo/api/breeds/image/random')

      if (!response.ok) {
        throw new Error(`Error: ${response.status}`)
      }
      const data = await response.json()
      console.log(data)
      let newDog = {
        breed: data.message.split("/")[4],
        id: Date.now(),
        image: data.message
      }
      addDog(newDog)
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }

  }
  function addDog(newDog) {
    setDogs([...dogs, newDog])
  }
  function removeDog(id) {
    setDogs(dogs.filter(dog => dog.id !== id))
  }
  function toggleFavourite(id) {
    setDogs(dogs.map(dog => dog.id === id ? { ...dog, isFavourite: !dog.isFavourite } : dog))
  }


  function addLike(id) {
    setDogs(dogs.map(dog => dog.id === id ? { ...dog, likes: (dog.likes ?? 0) + 1 } : dog))
  }

  function resetDog(id) {
    setDogs(dogs.map(dog => dog.id === id ? { ...dog, likes: 0, isFavourite: false } : dog))
  }

  const favouriteCount = dogs.filter(dog => dog.isFavourite).length

  useEffect(() => {
    document.title = `Dogs ${favouriteCount}★`
  }, [favouriteCount])

  useEffect(() => {
    localStorage.setItem("dogs", JSON.stringify(dogs))
  }, [dogs])




  return (
    <div className=" min-h-screen max-w-5xl mx-auto px-4">
      <Header
        title={<>Top <span className=" underline decoration-wavy decoration-[#FFD100] decoration-4 underline-offset-15">Dogs</span></>}
        favCount={favouriteCount} >

        <div>
          {showClock && <Clock />}
          <Button size="sm" onClick={() => setShowClock(!showClock)}>
            {showClock ? "Hide" : "Show"}
          </Button>
        </div>

      </Header >

      <nav className="flex justify-center gap-6 py-3 font-semibold text-slate-700">
        <Link to="/">Gallery</Link>
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<>
          <div className="flex flex-wrap justify-around items-center p-6">
            <DogForm onAddDog={addDog} />
            <Button variant="burst" size="lg" onClick={addRandomDog} disabled={loading}>{loading ? "Loading" : "Add a random dog"}</Button>
            {error && <p>{error}</p>}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" >
            {dogs.map(dog => (
              <DogCard
                key={dog.id}
                breed={dog.breed}
                image={dog.image}
                isFavourite={dog.isFavourite}
                onToggleFavourite={() => toggleFavourite(dog.id)}
                onRemoveDog={() => removeDog(dog.id)}
                onLike={() => addLike(dog.id)}
                likesCount={dog.likes}
                onReset={() => resetDog(dog.id)}
                id={dog.id}
              />
            ))}
          </div>
          <BreedPicker />
        </>} />
        <Route path="/about" element={<About />} />
        <Route path="/dogs/:id" element={<DogsPage dogs={dogs} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </div >
  )
}

export default App