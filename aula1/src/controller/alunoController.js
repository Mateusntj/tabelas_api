import * as repo from '../repository/alunoRepository.js';
import multer from'multer';


import { Router } from "express";
const upload = multer({ dest: 'public/storage' })
const endpoints = Router();


endpoints.get('/aluno', async (req, resp) => {
  let registros = await repo.listarAlunos();
  resp.send(registros);
})


endpoints.get('/aluno/filtro', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await repo.filtrarPorNome(nome);
  resp.send(registros);
})


endpoints.get('/aluno/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repo.consultarAluno(id);
  resp.send(registros);
})



endpoints.post('/aluno', async (req, resp) => {
  let novoAluno = req.body;

  let id = await repo.inserirAluno(novoAluno);
  resp.send({ novoId: id });
})


endpoints.put('/aluno/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repo.alterarAluno(id, novosDados);
  resp.send();
})


endpoints.put('/aluno/:id/imagem', upload.single('img'), async (req, resp) => {
    let caminho = req.file.path;   
    let id = req.params.id;

    await repo.alterarImagemAluno(id, caminho);
    resp.send();
})


endpoints.delete('/aluno/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repo.removerAluno(id);
  resp.send();
})



export default endpoints;
