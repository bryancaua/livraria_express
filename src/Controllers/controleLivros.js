
import { autorModel } from "../models/Autores.js";
import livroModel from "../models/Livros.js";

class LivroController {
  static async listarLivros(req, res) {
    try {
      const listaLivros = await livroModel.find({});
      res.status(200).json({ listaLivros });
    } catch (error) {
      res.status(500).json({
        message: `${error.message} - falha na requisição dos livros!`,
      });
    }
  }

  static async listarLivro(req, res) {
    try {
      const id = req.params.id;
      const livroEncontradoPorId = await livroModel.findById(id);
      res.status(200).json(livroEncontradoPorId);
    } catch (error) {
      res
        .status(500)
        .json({ message: `${error.message} - falha na requisição do livro!` });
    }
  }

  static async criarLivro(req, res) {
    const novoLivro = req.body;

    try {
      const autorEncontrado = await autorModel.findById(novoLivro.autor);
      const livroCompleto = { ...novoLivro, autor: { ...autorEncontrado._doc } };
      const livroCriado = await livroModel.create(livroCompleto); 
      res.status(201).json({ message: "Novo livro criado:", livro: livroCriado });
    } catch (error) {
      res
        .status(500)
        .json({ message: `${error.message} - falha ao cadastrar livro` });
    }
  }

  static async atualizarLivros(req, res) {
    try {
      const id = req.params.id;
      await livroModel.findByIdAndUpdate(id, req.body);
      res.status(200).json({ message: "livro atualizado com sucesso" });
    } catch (error) {
      res
        .status(500)
        .json({ message: `${error.message} - falha na atualização do livro!` });
    }
  }

    static async exclusãoLivros(req, res) {
    try {
      const id = req.params.id;
      await livroModel.findByIdAndDelete(id);
      res.status(200).json({ message: "livro excluído com sucesso!" });
    } catch (error) {
      res
        .status(500)
        .json({ message: `${error.message} - falha na exclusão do livro!` });
    }
  }

  static async listarLivrosPorEditora(req, res) {
    const editora = req.query.editora;

    try {
      const livrosPorEditora = await livroModel.find({ editora: editora });
      res.status(200).json(livrosPorEditora);
    } catch (error) {
        res.status(500).json({ message: `Erro na aplicação - ${error.message}` });
    }
  }
}

export default LivroController;
