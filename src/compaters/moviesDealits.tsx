import { useParams } from "react-router"

export default function moviesDealits() {
  
  // Get the trail id from the URL using React Router
  const id = useParams().id

  // Todo: Make API call to get trail details for "id"

  return (
    <div>
      <h1 className="text-4xl pb-4">Movies Details</h1>
      <p>Movies ID: {id}</p>
      <p>Movies details here...</p>
    </div>
  )
}