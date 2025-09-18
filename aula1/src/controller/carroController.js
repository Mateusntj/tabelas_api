import * as repo from '../repository/carroRepository.js';
import multer from'multer';


import { Router } from "express";
const upload = multer({ dest: 'public/storage' })
const endpoints = Router();


endpoints.get('/carro', async (req, resp) => {
  let registros = await repo.listarCarros();
  resp.send(registros);
})


endpoints.get('/carro/filtro', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await repo.filtrarPorNome(nome);
  resp.send(registros);
})


endpoints.get('/carro/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repo.consultarCarro(id);
  resp.send(registros);
})



endpoints.post('/carro', async (req, resp) => {
  let novoCarro = req.body;

  let id = await repo.inserirCarro(novoCarro);
  resp.send({ novoId: id });
})


endpoints.put('/carro/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repo.alterarCarro(id, novosDados);
  resp.send();
})


endpoints.put('/carro/:id/imagem', upload.single('img'), async (req, resp) => {
    let caminho = req.file.path;   
    let id = req.params.id;

    await repo.alterarImagemCarro(id, caminho);
    resp.send();
})


endpoints.delete('/carro/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repo.removerCarro(id);
  resp.send();
})



export default endpoints;
