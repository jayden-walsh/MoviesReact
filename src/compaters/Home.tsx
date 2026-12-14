import { useState, useEffect } from "react"
import type {  } from "../types" // import type definitions
import { Link } from "react-router/internal/react-server-client"

export default function Home() {
  const [Movies, setMovies] = useState<Movies[] | null>(null) // useState variable to store the movies data from API
  const apiUrl = "https://localhost:7083/api/movies" // API endpoint for movies

  // fetch movies from API
  useEffect(() => {
    fetch(apiUrl)
      .then((response) => response.json())
      .then((data: Movies[]) => setMovies(data))
  }, [])

  // note: the "div" in the loop below should be its own component and pass the movie data as props

  if (!Movies) 
    return <p>Loading...</p>
  else
    return (
        <>        
            <h1 className="text-4xl pb-4">Movies</h1>
            {Movies.map((Movie) => (
                <div key={Movie.id} className="mb-4">
                    <h2 className="text-2xl pb-2">{Movie.title}</h2>
                    <p>{Movie.description}</p>
                    <p>Catlogs: {Movie.catlogs.title}</p>
                    <p><Link to={`/Movies/${Movie.id}`} className="text-blue-500">View</Link></p>
                </div>
            ))}        
        </>
  )
}