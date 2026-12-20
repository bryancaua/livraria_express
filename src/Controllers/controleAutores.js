import NaoEncontrado from "../errors/NaoEncontrado.js";
import { autorModel } from "../models/index.js";

class AutorController {

    static async listarAutores(req, res, next) {
        try {
            const listaAutores = autorModel.find();
            req.resultado = listaAutores;

            next();
        } catch (error) {
            next(error);
        }
    }

    static async listarAutor(req, res, next) {
        try {
            const id = req.params.id;
            const autor = await autorModel.findById(id);

            if (autor !== null) {
                res.status(200).json({ autor });
            } else {
                next(new NaoEncontrado("ID do autor não localizado"));
            }
        } catch (error) {
            next(error);
        }
    }

    static async criarAutor(req, res, next) {
        try {
            const autorCriado = await autorModel.create(req.body);
            res.status(201).json({ message: "Autor criado com sucesso!", autor: autorCriado });
        } catch (error) {
            next(error);
        }
    }
    static async atualizarAutor(req, res, next) {
        try {
            const id = req.params.id;
            const autor = await autorModel.findByIdAndUpdate(id, req.body);

            if (autor !== null) {
                res.status(200).json({ message: "autor atualizado com sucesso" });
            } else {
                next(new NaoEncontrado("Não foi possível encontrar o ID do autor informado"));
            }
        } catch (error) {
            next(error);
        }
    }

    static async exclusãoAutor(req, res, next) {
        try {
            const id = req.params.id;
            const autor = await autorModel.findByIdAndDelete(id, req.body);

            if (autor !== null) {
                res.status(200).json({ message: "autor excluído com sucesso" });
            } else {
                next(new NaoEncontrado("Não foi possível encontrar o ID do autor informado"));
            }
        } catch (error) {
            next(error);
        }
    }
}

export default AutorController;