import express from "express";
import LivroController from "../Controllers/controleLivros.js";
import paginarRotas from "../middlewares/paginar.js";

const routes = express.Router();

routes.get("/livros", LivroController.listarLivros, paginarRotas);

routes.get("/livros/search", LivroController.listarLivrosPorFiltro, paginarRotas);

routes.get("/livros/:id", LivroController.listarLivro);

routes.post("/livros", LivroController.criarLivro);

routes.put("/livros/:id", LivroController.atualizarLivros);

routes.delete("/livros/:id", LivroController.exclusãoLivros);



export default routes;