import { conection } from "./conection.js"


export async function listarCrushes() {
  const comando = `
    SELECT * 
      FROM crush
  `

  let [registros] = await conection.query(comando);
  return registros;
}

export async function consultarCrush(id) {
  const comando = `
    SELECT * 
      FROM crush
     WHERE id = ?
  `

  let [registros] = await conection.query(comando, [id]);
  return registros[0];
}


export async function filtrarPorNome(nome) {
  const comando = `
    SELECT * 
      FROM crush
     WHERE nome like ?
  `

  let [registros] = await conection.query(comando, ['%'+nome+'%']);
  return registros;
}



export async function inserirCrush(novoCrush) {
  const comando = `
    INSERT INTO crush (nome, carga_horaria, area)
               values (?, ?, ?)
  `

  let [info] = await conection.query(comando, [novoCrush.nome, novoCrush.carga_horaria, novoCrush.area]);
  return info.insertId;
}



export async function alterarCrush(id, novosDados) {
  const comando = `
    UPDATE crush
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


export async function deletarCrush(id) {
  const comando = `
    DELETE FROM crush
          WHERE id = ?
  `

  let [info] = await conection.query(comando, [id]);
}

export async function alterarImagemCrush(id, caminho) {
  const comando = `
    UPDATE crush
       SET img_crush = ?
     WHERE id = ?
  `

  const [info] = await conection.query(comando, [caminho, id])
}
