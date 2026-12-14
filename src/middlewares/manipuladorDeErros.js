import mongoose from "mongoose";

// eslint-disable-next-line no-unused-vars
function manipuladorDeErros(error, req, res, next) {
    console.log(error);

    if (error instanceof mongoose.Error.CastError) {
        res.status(400).json({ message: "Um ou mais dados informados estão incorretos" });
    }
    else if (error instanceof mongoose.Error.ValidationError) {
        const mensagemDeErro = Object.values(error.errors)
        .map(error => error.message)
        .join("; ");

        res.status(400).json({ message: `Ocorreu um erro na validação de dados: ${mensagemDeErro}` })
    }
    else {
        res.status(500).json({ message: "Erro interno de servidor" });
    }
}

export default manipuladorDeErros;