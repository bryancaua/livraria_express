import NaoEncontrado from "../errors/NaoEncontrado.js";

import { autorModel, livroModel } from "../models/index.js";

class LivroController {

  static async listarLivros(req, res, next) {
    try {
      const buscarLivros = livroModel.find();
      req.resultado = buscarLivros;

      next();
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
        next(new NaoEncontrado("ID do livro não localizado"));
      }
    } catch (error) {
      next(error);
    }
  }

  static async criarLivro(req, res, next) {
    try {
      let livro = new livroModel(req.body);
      const livroResultado = await livro.save();
      res.status(201).send(livroResultado);
    }
    catch (error) {
      next(error);
    }
  }

  static async atualizarLivros(req, res, next) {
    try {
      const id = req.params.id;
      const livroResultado = await livroModel.findByIdAndUpdate(id, req.body);

      if (livroResultado !== null) {
        res.status(200).json({ message: "livro atualizado com sucesso" });
      } else {
        next(new NaoEncontrado("ID do livro não localizado"));
      }
    } catch (error) {
      next(error);
    }
  }

  static async exclusãoLivros(req, res, next) {
    try {
      const id = req.params.id;
      const livroResultado = await livroModel.findByIdAndDelete(id);

      if (livroResultado !== null) {
        res.status(200).json({ message: "livro excluído com sucesso" });
      } else {
        next(new NaoEncontrado("ID do livro não encontrado"));
      }
    } catch (error) {
      next(error);
    }
  }

  static async listarLivrosPorFiltro(req, res, next) {
    try {
      const busca = await processaBusca(req.query);

      if (busca !== null) {
        const livrosPorFiltro = livroModel.find(busca);
        req.resultado = livrosPorFiltro;

        next();
      } else {
        res.status(200).send([]);
      }
    } catch (error) {
      next(error);
    }
  }
}

async function processaBusca(parametros) {
  const { editora, titulo, minPaginas, maxPaginas, nomeAutor } = parametros;

  let busca = {};

  if (editora) busca.editora = editora;
  if (titulo) busca.titulo = { $regex: titulo, $options: "i" };
  if (minPaginas) busca.minPaginas = { $gte: minPaginas };
  if (maxPaginas) busca.maxPaginas = { ...busca.maxPaginas, $lte: maxPaginas };

  if (nomeAutor) {
    let autor = await autorModel.findOne({ nome: nomeAutor });

    if (autor !== null) {
      busca.autor = autor._id;
    } else {
      busca.autor = null;
    }
  }

  return busca;
}

export default LivroController;
