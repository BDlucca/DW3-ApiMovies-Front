import movieService from "../services/movieService.js";
import { ObjectId } from "mongodb";

// funçao para listar os filmes
const getAllmovies = async (req, res) => {
  try {
    const movies = await movieService.getAll();
    res.status(200).json({ movies: movies });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error interno no servidor" });
  }
};
export default { getAllmovies};
