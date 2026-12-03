import express, { json } from "express";
import connectDataBase from "./config/dbConnect.js";
import routes from "./Routes/index.js";

const connection = await connectDataBase();

connection.on("error", (error) => {
    console.error("Erro de conexão", error);
});

connection.once("open", () => {
    console.log("Conexão com o banco de dados bem sucedida!");
})

const app = express();
routes(app);

export default app;

