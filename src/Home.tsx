import { useState, useEffect } from "react"
import { Link } from "react-router"
import type { Movie  } from "./types"

export default function Home() {
  const [movies, setMovies] = useState<Movie[] | null>(null)
  const apiUrl = "https://localhost:7021/api/Movies"

  useEffect(() => {
    fetch(apiUrl)
      .then((response) => response.json())
      .then((data: Movie[]) => setMovies(data))
  }, [])

  if (!movies) return <p>Loading...</p>

  return (
    <>
      <h1 className="text-4xl pb-4">Movies</h1>
      {movies.map((movie) => (
        <div key={movie.id} className="mb-4">
          <h2 className="text-2xl pb-2">{movie.title}</h2>
          <p>{movie.description}</p>
          <p><img src={movie.imageUrl} alt={movie.title} className="w-64 h-auto" /></p>
          <p>
            <Link to={`/Movies/${movie.id}`} className="text-blue-500">View</Link>
          </p>
        </div>
      ))}
    </>
  )
}