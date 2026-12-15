import { prisma } from '../config/database.js';

export class ParticipantesRepositoryPrisma {
  constructor(client = prisma) { this.client = client; }

  async buscarPorId(id) {
    return this.client.participante.findUnique({ where: { id } });
  }

  async buscarPorEmail(email) {
    return this.client.participante.findUnique({ where: { email } });
  }

  async criar({ nome, email }) {
    try {
      return await this.client.participante.create({ data: { nome, email } });
    } catch (erro) {
      if (erro.code === 'P2002') return null;
      throw erro;
    }
  }
}
