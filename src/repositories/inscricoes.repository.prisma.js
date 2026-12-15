import { prisma } from '../config/database.js';
import { ParticipantesRepositoryPrisma } from './participantes.repository.prisma.js';
import { EventosRepositoryPrisma } from './eventos.repository.prisma.js';

export class InscricoesRepositoryPrisma {
  constructor(client = prisma) { this.client = client; }

  async buscarPorParticipanteEvento(participanteId, eventoId) {
    return this.client.inscricao.findUnique({
      where: { participanteId_eventoId: { participanteId, eventoId } }
    });
  }

  async contarPorEvento(eventoId) {
    return this.client.inscricao.count({ where: { eventoId } });
  }

  async listarPorEvento(eventoId) {
    return this.client.inscricao.findMany({
      where: { eventoId },
      include: { participante: true },
      orderBy: { id: 'asc' }
    });
  }

  async criar({ participanteId, eventoId }) {
    return this.client.inscricao.create({ data: { participanteId, eventoId } });
  }
  
  async executarEmTransacao(operacao) {
    for (let tentativa = 0; ; tentativa++) {
      try {
        return await this.client.$transaction(async (tx) => operacao(
          new InscricoesRepositoryPrisma(tx),
          new ParticipantesRepositoryPrisma(tx),
          new EventosRepositoryPrisma(tx)
        ));
      } catch (erro) {
        if (tentativa >= 3 || !['P2034', 'P1008', 'P2028', 'P2002'].includes(erro.code)) {
          throw erro;
        }
        await new Promise(resolve => setTimeout(resolve, 25 * (tentativa + 1)));
      }
    }
  }
}
