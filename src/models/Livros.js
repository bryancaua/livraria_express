import mongoose from "mongoose";
import mongooseAutoPopulate from "mongoose-autopopulate";

const livroSchema = new mongoose.Schema({
    id: { type: mongoose.Schema.Types.ObjectId },
    titulo: {
        type: String,
        required: [true, "O título do livro deve ser informado"]
    },
    editora: {
        type: String,
        required: [true, "A Editora é obrigatória"],
        enum: {
            values: ["Casa do código", "Alura", "Editora nova fronteira"],
            message: "A Editora {VALUE} não está entre as permitidas."
        }
    },
    preco: { type: Number },
    paginas: {
        type: Number,
        validate: {
            validator: function validaPaginas(paginas) {
                return paginas >= 10 && paginas <= 5000
            },
            message: "O número de páginas deve estar entre 20 e 2000, o seu valor inválido foi: {VALUE}"
        }
    },
    autor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "autores",
        required: [true, "O(A) autor(a) é necessário(a)"],
        autopopulate: true
    }

}, { versionKey: false });


livroSchema.plugin(mongooseAutoPopulate);
const livroModel = mongoose.model("livros", livroSchema);

export default livroModel;