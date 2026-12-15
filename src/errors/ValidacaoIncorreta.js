import RequisicaoIncorreta from "./RequisicaoIncorreta.js";

class ValidacaoIncorreta extends RequisicaoIncorreta {
    constructor(error) {
         const mensagemDeErro = Object.values(error.errors)
        .map(error => error.message)
        .join("; ");

        super(`Os seguintes erros foram encontrados: ${mensagemDeErro}`, 400);
    }
}

export default ValidacaoIncorreta;