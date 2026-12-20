import express from "express";
import AutorController from "../Controllers/controleAutores.js";
import paginarRotas from "../middlewares/paginar.js";

const autoresRoutes = express.Router();

autoresRoutes.get("/autores", AutorController.listarAutores, paginarRotas);

autoresRoutes.get("/autores/:id", AutorController.listarAutor);

autoresRoutes.post("/autores", AutorController.criarAutor);

autoresRoutes.put("/autores/:id", AutorController.atualizarAutor);

autoresRoutes.delete("/autores/:id", AutorController.exclusãoAutor);

export default autoresRoutes;



