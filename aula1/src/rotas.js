import cursoController from './controller/cursoController.js'
import alunoController from './controller/alunoController.js'
import appleController from './controller/appleController.js'
import carroController from './controller/carroController.js'
import crushController from './controller/crushController.js'
import loginController from './controller/loginController.js'


import express from 'express'

export function adicionarRotas(api) {
  api.use(cursoController);
  api.use(alunoController);
  api.use(appleController);
  api.use(carroController);
  api.use(crushController);
  api.use(loginController);
  api.use('/public/storage', express.static('public/storage')
  


 
  );
}