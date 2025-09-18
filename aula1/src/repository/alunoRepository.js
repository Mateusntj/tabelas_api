import { conection } from "./conection.js"


export async function listarAlunos() {
  const comando = `
    SELECT * 
      FROM aluno
  `

  let [registros] = await conection.query(comando);
  return registros;
}

export async function consultarAluno(id) {
  const comando = `
    SELECT * 
      FROM aluno
     WHERE id = ?
  `

  let [registros] = await conection.query(comando, [id]);
  return registros[0];
}


export async function filtrarPorNome(nome) {
  const comando = `
    SELECT * 
      FROM aluno
     WHERE nome like ?
  `

  let [registros] = await conection.query(comando, ['%'+nome+'%']);
  return registros;
}



export async function inserirAluno(novoAluno) {
  const comando = `
    INSERT INTO aluno (nome, carga_horaria, area)
               values (?, ?, ?)
  `

  let [info] = await conection.query(comando, [novoAluno.nome, novoAluno.carga_horaria, novoAluno.area]);
  return info.insertId;
}



export async function alterarAluno(id, novosDados) {
  const comando = `
    UPDATE aluno
       SET nome = ?,
           carga_horaria = ?,
           area = ?
     WHERE id = ?
  `

  let [info] = await conection.query(comando, [
    novosDados.nome,
    novosDados.carga_horaria,
    novosDados.area,
    id
  ])
}


export async function deletarAluno(id) {
  const comando = `
    DELETE FROM aluno
          WHERE id = ?
  `

  let [info] = await conection.query(comando, [id]);
}

export async function alterarImagemAluno(id, caminho) {
  const comando = `
    UPDATE aluno
       SET img_aluno = ?
     WHERE id = ?
  `

  const [info] = await conection.query(comando, [caminho, id])
}
