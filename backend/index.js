import express from "express"
import axios from "axios"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config()

const app = express()
app.use(cors())

const PORT = process.env.PORT || 5000
const API_KEY = process.env.OMDB_API_KEY


// Search movie by TITLE
app.get("/api/search", async (req, res) => {

  try {

    const title = req.query.title

    const response = await axios.get(
      `http://www.omdbapi.com/?apikey=${API_KEY}&t=${title}`
    )

    res.json(response.data)

  } catch (error) {

    res.status(500).json({ message: "Error fetching movie" })

  }

})



// Search movie by ID
app.get("/api/movie/:id", async (req, res) => {

  try {

    const id = req.params.id

    const response = await axios.get(
      `http://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
    )

    res.json(response.data)

  } catch (error) {

    res.status(500).json({ message: "Error fetching movie" })

  }

})


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})