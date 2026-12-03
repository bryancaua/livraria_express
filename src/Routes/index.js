import express from "express";
import livrosRoutes from "./livroRoutes.js";
import autoresRoutes from "./autorRoutes.js";

const routes = (app) => {
    app.route("/").get((req, res) => res.status(200).send("Curso de Node.js com express"));

    app.use(express.json(), livrosRoutes, autoresRoutes);
}

export default routes;