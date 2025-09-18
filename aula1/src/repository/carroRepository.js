import { conection } from "./conection.js"


export async function listarCarros() {
  const comando = `
    SELECT * 
      FROM carro
  `

  let [registros] = await conection.query(comando);
  return registros;
}

export async function consultarCarro(id) {
  const comando = `
    SELECT * 
      FROM carro
     WHERE id = ?
  `

  let [registros] = await conection.query(comando, [id]);
  return registros[0];
}


export async function filtrarPorNome(nome) {
  const comando = `
    SELECT * 
      FROM carro
     WHERE nome like ?
  `

  let [registros] = await conection.query(comando, ['%'+nome+'%']);
  return registros;
}



export async function inserirCarro(novoCarro) {
  const comando = `
    INSERT INTO carro (nome, carga_horaria, area)
               values (?, ?, ?)
  `

  let [info] = await conection.query(comando, [novoCarro.nome, novoCarro.carga_horaria, novoCarro.area]);
  return info.insertId;
}



export async function alterarCarro(id, novosDados) {
  const comando = `
    UPDATE carro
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


export async function deletarCarro(id) {
  const comando = `
    DELETE FROM carro
          WHERE id = ?
  `

  let [info] = await conection.query(comando, [id]);
}

export async function alterarImagemCarro(id, caminho) {
  const comando = `
    UPDATE carro
       SET img_carro = ?
     WHERE id = ?
  `

  const [info] = await conection.query(comando, [caminho, id])
}
