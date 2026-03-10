import { useState } from "react"
import { searchMovieByTitle, searchMovieById } from "./api/movieApi"
import MovieCard from "./components/Moviecard"

function App() {

  const [title, setTitle] = useState("")
  const [movieId, setMovieId] = useState("")
  const [movie, setMovie] = useState(null)

  const handleTitleSearch = async () => {
    try {
      const res = await searchMovieByTitle(title)
      setMovie(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  const handleIdSearch = async () => {
    try {
      const res = await searchMovieById(movieId)
      setMovie(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 flex flex-col items-center p-10">

      <h1 className="text-4xl font-bold text-white mb-10">
        🎬 Movie Search App
      </h1>


      {/* Search Box */}

      <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-xl space-y-6">

        {/* Title Search */}

        <div className="flex flex-col gap-2">
          <label className="font-semibold text-gray-700">
            Search Movie by Title
          </label>

          <div className="flex gap-3">

            <input
              type="text"
              placeholder="Example: 3 Idiots"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-1 border border-gray-300 px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              onClick={handleTitleSearch}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
            >
              Search
            </button>

          </div>
        </div>


        {/* ID Search */}

        <div className="flex flex-col gap-2">
          <label className="font-semibold text-gray-700">
            Search Movie by IMDB ID
          </label>

          <div className="flex gap-3">

            <input
              type="text"
              placeholder="Example: tt1187043"
              value={movieId}
              onChange={(e) => setMovieId(e.target.value)}
              className="flex-1 border border-gray-300 px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-green-500"
            />

            <button
              onClick={handleIdSearch}
              className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
            >
              Get Movie
            </button>

          </div>
        </div>

      </div>


      {/* Movie Result */}

      {movie && movie.Response === "True" && (

        <div className="mt-10 flex flex-col items-center gap-6">

          <MovieCard movie={movie} />

          <div className="bg-white p-6 rounded-xl shadow-lg max-w-2xl">

            <p><b>Title:</b> {movie.Title}</p>
            <p><b>Year:</b> {movie.Year}</p>
            <p><b>Genre:</b> {movie.Genre}</p>
            <p><b>Actors:</b> {movie.Actors}</p>
            <p><b>Director:</b> {movie.Director}</p>
            <p className="mt-3"><b>Plot:</b> {movie.Plot}</p>

          </div>

        </div>

      )}

    </div>
  )
}

export default App