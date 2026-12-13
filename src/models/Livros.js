/* eslint-disable no-dupe-keys */
import mongoose from "mongoose";
import { autorSchema } from "./Autores.js";

const livroSchema = new mongoose.Schema({
    id: { type: mongoose.Schema.Types.ObjectId },
    titulo: { type: String, required: true },
    autor: { type: String },
    editora: { type: String },
    preco: { type: Number },
    paginas: { type: Number },
    autor: autorSchema
}, { versionKey: false });

const livroModel = mongoose.model("livros", livroSchema);

export default livroModel;