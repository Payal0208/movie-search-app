import axios from "axios"

const API = axios.create({
  baseURL: "http://localhost:5000/api"
})

export const searchMovieByTitle = (title) => API.get(`/search?title=${title}`)

export const searchMovieById = (id) => API.get(`/movie/${id}`)