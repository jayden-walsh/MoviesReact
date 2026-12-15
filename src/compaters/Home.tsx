import { useState, useEffect } from "react"
import type { Movie } from "../types" // import type definitions
import { Link } from "react-router" // or "react-router-dom" if you're on v6

export default function Home() {
  const [movies, setMovies] = useState<Movie[] | null>(null)
  const [error, setError] = useState<string | null>(null)
 const apiUrl = "https://localhost:7021/api/Movies"

  useEffect(() => {//fetch data from the API
    fetch(apiUrl)//error handling for the fetch request
      .then((response) => {
        if (!response.ok) throw new Error(`Request failed: ${response.status}`)
        return response.json()
      })
      .then((data: Movie[]) => setMovies(data))//set the state of the movies to the data returned from the API
      .catch((err) => setError(err.message))//catch any errors that occur during the fetch request
  }, [])

  if (error) return <p>Something went wrong: {error}</p>
  if (!movies) return <p>Loading...</p>

  return (
    <>
      <h1 className="text-4xl pb-4">Movies</h1>
      {movies.map((movie) => (
        <div key={movie.id} className="mb-4">
          <h2 className="text-2xl pb-2">{movie.title}</h2>
          <p>{movie.description}</p>
          <p><img src={movie.imageUrl} alt={movie.title} className="w-64 h-auto" /></p>
        </div>
      ))}
    </>
  )
}