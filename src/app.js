import express from "express";
import connectDataBase from "./config/dbConnect.js";
import routes from "./Routes/index.js";
import manipuladorDeErros from "./middlewares/manipuladorDeErros.js";
import manipulador404 from "./middlewares/manipulador404.js";

const connection = await connectDataBase();

connection.on("error", (error) => {
    console.error("Erro de conexão", error);
});

connection.once("open", () => {
    console.log("Conexão com o banco de dados bem sucedida!");
})

const app = express();

app.get("/livros", (req, res, next) => {
  console.log("Middleware registrado no GET da rota /livros");
  next();
});

routes(app);

app.use(manipulador404);

app.use(manipuladorDeErros);

export default app;

