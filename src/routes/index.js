import { Router } from 'express';
import { LocaisRepositoryPrisma } from '../repositories/locais.repository.prisma.js';
import { EventosRepositoryPrisma } from '../repositories/eventos.repository.prisma.js';
import { ParticipantesRepositoryPrisma } from '../repositories/participantes.repository.prisma.js';
import { InscricoesRepositoryPrisma } from '../repositories/inscricoes.repository.prisma.js';
import { LocaisService } from '../services/locais.service.js';
import { EventosService } from '../services/eventos.service.js';
import { ParticipantesService } from '../services/participantes.service.js';
import { InscricoesService } from '../services/inscricoes.service.js';
import { LocaisController } from '../controllers/locais.controller.js';
import { EventosController } from '../controllers/eventos.controller.js';
import { ParticipantesController } from '../controllers/participantes.controller.js';
import { InscricoesController } from '../controllers/inscricoes.controller.js';
import {
  validarLocal, validarEvento, validarParticipante, validarInscricao, validarId
} from '../middlewares/validacao.middleware.js';

export function criarRotas() {
  const router = Router();
  
  const locaisRepo = new LocaisRepositoryPrisma();
  const eventosRepo = new EventosRepositoryPrisma();
  const participantesRepo = new ParticipantesRepositoryPrisma();
  const inscricoesRepo = new InscricoesRepositoryPrisma();

  const locaisService = new LocaisService(locaisRepo);
  const eventosService = new EventosService(eventosRepo, locaisRepo);
  const participantesService = new ParticipantesService(participantesRepo);
  const inscricoesService = new InscricoesService(inscricoesRepo, participantesRepo, eventosRepo);

  const locais = new LocaisController(locaisService);
  const eventos = new EventosController(eventosService);
  const participantes = new ParticipantesController(participantesService);
  const inscricoes = new InscricoesController(inscricoesService);

  router.get('/', (req, res) => res.redirect('/eventos'));
  router.get('/eventos', eventos.pagina);
  router.get('/api/locais', locais.listar);
  router.post('/api/locais', validarLocal, locais.criar);
  router.get('/api/eventos', eventos.listarApi);
  router.post('/api/eventos', validarEvento, eventos.criar);
  router.post('/api/participantes', validarParticipante, participantes.criar);
  router.post('/api/inscricoes', validarInscricao, inscricoes.criar);
  router.get('/api/eventos/:id/participantes', validarId, inscricoes.listarPorEvento);

  return router;
}
