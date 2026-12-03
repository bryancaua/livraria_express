import { autorModel } from "../models/Autores.js";

class AutorController {

    static async listarAutores(req, res) {
        try {
            const listaAutores = await autorModel.find();
            res.status(200).json({ listaAutores });
        } catch (error) {
            res.status(500).json({ message: `Erro na busca dos autores - ${error.message}` });
        }
    }

    static async listarAutor(req, res) {
        try {
            const id = req.params.id;
            const autor = await autorModel.findById(id);
            res.status(200).json({ autor });
        } catch (error) {
            res.status(500).json({ message: `Erro na busca do autor - ${error.message}` });
        }
    }

    static async criarAutor (req, res) {
        try {
            const autorCriado = await autorModel.create(req.body);
            res.status(201).json({ message: "Autor criado com sucesso!", autor: autorCriado });
        } catch (error) {
            res.status(500).json({ message: `Erro na criação do autor - ${error.message}` });
        }
    }

      static async atualizarAutor(req, res) {
        try {
          const id = req.params.id;
          await autorModel.findByIdAndUpdate(id, req.body);
          res.status(200).json({ message: "livro atualizado com sucesso" });
        } catch (error) {
          res
            .status(500)
            .json({ message: `${error.message} - falha na atualização do livro!` });
        }
      }
    
        static async exclusãoAutor(req, res) {
        try {
          const id = req.params.id;
          await autorModel.findByIdAndDelete(id);
          res.status(200).json({ message: "livro excluído com sucesso!" });
        } catch (error) {
          res
            .status(500)
            .json({ message: `${error.message} - falha na exclusão do livro!` });
        }
      }
}

export default AutorController;