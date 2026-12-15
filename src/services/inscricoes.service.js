import { AppError } from '../utils/appError.js';

export class InscricoesService {
  constructor(repo, participantesRepo, eventosRepo) {
    this.repo = repo;
    this.participantesRepo = participantesRepo;
    this.eventosRepo = eventosRepo;
  }

  async inscrever({ participanteId, eventoId }) {
    return this.repo.executarEmTransacao(async (repo, participantesRepo, eventosRepo) => {
      const participante = await participantesRepo.buscarPorId(participanteId);
      if (!participante) throw new AppError('participante inexistente', 404);

      const evento = await eventosRepo.buscarPorId(eventoId);
      if (!evento) throw new AppError('evento inexistente', 404);

      if (await repo.buscarPorParticipanteEvento(participanteId, eventoId)) {
        throw new AppError('participante já inscrito neste evento', 409);
      }

      const total = await repo.contarPorEvento(eventoId);
      if (total >= evento.vagas) throw new AppError('evento sem vagas', 422);

      return repo.criar({ participanteId, eventoId });
    });
  }

  async listarPorEvento(eventoId) {
    const evento = await this.eventosRepo.buscarPorId(eventoId);
    if (!evento) throw new AppError('evento inexistente', 404);

    const inscricoes = await this.repo.listarPorEvento(eventoId);
    return inscricoes.map(inscricao => inscricao.participante);
  }
}
