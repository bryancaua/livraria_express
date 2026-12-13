import { autorModel } from "../models/Autores.js";
import livroModel from "../models/Livros.js";

class LivroController {
  static async listarLivros(req, res, next) {
    try {
      const listaLivros = await livroModel.find({});
      res.status(200).json({ listaLivros });
    } catch (error) {
      next(error);
    }
  }

  static async listarLivro(req, res, next) {
    try {
      const id = req.params.id;
      const livroEncontradoPorId = await livroModel.findById(id);

      if (livroEncontradoPorId !== null) {
        res.status(200).json(livroEncontradoPorId);
      } else {
        res.status(404).json({ message: "Id de livro não encontrado" })
      }
    } catch (error) {
      next(error);
    }
  }

  static async criarLivro(req, res, next) {
    const novoLivro = req.body;

    try {
      const autorEncontrado = await autorModel.findById(novoLivro.autor);
      const livroCompleto = { ...novoLivro, autor: { ...autorEncontrado._doc } };
      const livroCriado = await livroModel.create(livroCompleto);
      res.status(201).json({ message: "Novo livro criado:", livro: livroCriado });
    } catch (error) {
      next(error);
    }
  }

  static async atualizarLivros(req, res, next) {
    try {
      const id = req.params.id;
      await livroModel.findByIdAndUpdate(id, req.body);
      res.status(200).json({ message: "livro atualizado com sucesso" });
    } catch (error) {
      next(error);
    }
  }

  static async exclusãoLivros(req, res, next) {
    try {
      const id = req.params.id;
      await livroModel.findByIdAndDelete(id);
      res.status(200).json({ message: "livro excluído com sucesso!" });
    } catch (error) {
      next(error);
    }
  }

  static async listarLivrosPorEditora(req, res, next) {
    const editora = req.query.editora;

    try {
      const livrosPorEditora = await livroModel.find({ editora: editora });
      res.status(200).json(livrosPorEditora);
    } catch (error) {
      next(error);
    }
  }
}

export default LivroController;
