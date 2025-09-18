import * as repo from '../repository/crushRepository.js';
import multer from'multer';


import { Router } from "express";
const upload = multer({ dest: 'public/storage' })
const endpoints = Router();


endpoints.get('/crush', async (req, resp) => {
  let registros = await repo.listarCrushes();
  resp.send(registros);
})


endpoints.get('/crush/filtro', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await repo.filtrarPorNome(nome);
  resp.send(registros);
})


endpoints.get('/crush/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repo.consultarCrush(id);
  resp.send(registros);
})



endpoints.post('/crush', async (req, resp) => {
  let novoCrush = req.body;

  let id = await repo.inserirCrush(novoCrush);
  resp.send({ novoId: id });
})


endpoints.put('/crush/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repo.alterarCrush(id, novosDados);
  resp.send();
})


endpoints.put('/crush/:id/imagem', upload.single('img'), async (req, resp) => {
    let caminho = req.file.path;   
    let id = req.params.id;

    await repo.alterarImagemCrush(id, caminho);
    resp.send();
})


endpoints.delete('/crush/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repo.removerCrush(id);
  resp.send();
})



export default endpoints;
