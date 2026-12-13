/* eslint-disable no-unused-vars */
import mongoose, { Schema, version } from "mongoose";

const autorSchema = new mongoose.Schema({
    id: { type: mongoose.Schema.Types.ObjectId },
    nome: { type: String, required: true },
    nacionalidade: { type: String }
}, { versionKey: false });

const autorModel = mongoose.model("autores", autorSchema);

export { autorModel, autorSchema }; 