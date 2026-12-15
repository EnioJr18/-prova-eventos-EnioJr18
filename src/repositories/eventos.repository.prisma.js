import { prisma } from '../config/database.js';

export class EventosRepositoryPrisma {
  constructor(client = prisma) { this.client = client; }

  async listarTodos() {
    return this.client.evento.findMany({
      include: { local: true },
      orderBy: { id: 'asc' }
    });
  }

  async buscarPorId(id) {
    return this.client.evento.findUnique({ where: { id } });
  }

  async criar({ titulo, data, vagas, localId }) {
    return this.client.evento.create({ data: { titulo, data, vagas, localId } });
  }
}
