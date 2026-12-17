import NaoEncontrado from "../errors/NaoEncontrado.js";
import { livroModel } from "../models/index.js";

class LivroController {
  static async listarLivros(req, res, next) {
    try {
      const listaLivros = await livroModel.find({})
      .populate('autor', 'nome nacionalidade') 
      .exec();
      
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

      if(livroResultado !== null) {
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
            
      if(livroResultado !== null) {
        res.status(200).json({ message: "livro excluído com sucesso" });
      } else {
        next(new NaoEncontrado("ID do livro não localizado"));
      }
    } catch (error) {
      next(error);
    }
  }

  static async listarLivrosPorFiltro(req, res, next) {
    try {
      const {editora, titulo, minPaginas, maxPaginas} = req.query;

      const busca = {};

      const regex = new RegExp(titulo, "i");
      
      if(editora) busca.editora = editora;
      if(titulo) busca.titulo = regex;
      if(minPaginas) busca.paginas = { $gte: minPaginas };
      if(maxPaginas) busca.paginas = { ...busca.paginas, $lte: maxPaginas }

      const livrosPorFiltro = await livroModel.find(busca);
      res.status(200).json(livrosPorFiltro);
    } catch (error) {
      next(error);
    }
  }
}

export default LivroController;
