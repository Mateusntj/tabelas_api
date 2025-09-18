import { conection } from "./conection.js"


export async function listarApples() {
  const comando = `
    SELECT * 
      FROM apple
  `

  let [registros] = await conection.query(comando);
  return registros;
}

export async function consultarApple(id) {
  const comando = `
    SELECT * 
      FROM apple
     WHERE id = ?
  `

  let [registros] = await conection.query(comando, [id]);
  return registros[0];
}


export async function filtrarPorNome(nome) {
  const comando = `
    SELECT * 
      FROM apple
     WHERE nome like ?
  `

  let [registros] = await conection.query(comando, ['%'+nome+'%']);
  return registros;
}



export async function inserirApple(novoApple) {
  const comando = `
    INSERT INTO apple (nome, carga_horaria, area)
               values (?, ?, ?)
  `

  let [info] = await conection.query(comando, [novoApple.nome, novoApple.carga_horaria, novoApple.area]);
  return info.insertId;
}



export async function alterarApple(id, novosDados) {
  const comando = `
    UPDATE apple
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


export async function deletarApple(id) {
  const comando = `
    DELETE FROM apple
          WHERE id = ?
  `

  let [info] = await conection.query(comando, [id]);
}

export async function alterarImagemApple(id, caminho) {
  const comando = `
    UPDATE apple
       SET img_apple = ?
     WHERE id = ?
  `

  const [info] = await conection.query(comando, [caminho, id])
}
