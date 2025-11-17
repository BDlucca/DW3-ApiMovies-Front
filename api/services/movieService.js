import Movie from "../models/Movies.js";

class movieService {
  //Buscando os registro do banco
  async getAll() {
    try {
      const movie = await movie.find();
      return movie;
    } catch (error) {
      console.log(error);
    }
  }}
export default new movieService();
