import { prisma } from '../config/database.js';

export class LocaisRepositoryPrisma {
  async listarTodos() {
    return prisma.local.findMany({ orderBy: { id: 'asc' } });
  }

  async buscarPorId(id) {
    return prisma.local.findUnique({ where: { id } });
  }

  async criar({ nome, cidade }) {
    return prisma.local.create({ data: { nome, cidade } });
  }
}
