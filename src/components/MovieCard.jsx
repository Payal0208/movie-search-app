function MovieCard({ movie }) {

  return (

    <div className="bg-white rounded-xl shadow-xl p-4 w-72 text-center">

      <img
        src={movie.Poster !== "N/A"
          ? movie.Poster
          : "https://via.placeholder.com/300"}
        alt={movie.Title}
        className="w-full h-[400px] object-cover rounded-lg"
      />

      <h2 className="text-xl font-bold mt-3 text-gray-800">
        {movie.Title}
      </h2>

      <p className="text-gray-600">
        {movie.Year}
      </p>

    </div>

  )
}

export default MovieCard