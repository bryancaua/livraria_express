import mongoose from "mongoose";

const livroSchema = new mongoose.Schema({
    id: { type: mongoose.Schema.Types.ObjectId },
    titulo: {
        type: String,
        required: [true, "O título do livro deve ser informado"]
    },
    editora: {
        type: String,
        required: [true, "A Editora é obrigatória"]
    },
    preco: { type: Number },
    paginas: { type: Number },
    autor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "autores",
        required: [true, "O(A) autor(a) é necessário(a)"]
    }

}, { versionKey: false });

const livroModel = mongoose.model("livros", livroSchema);

export default livroModel;