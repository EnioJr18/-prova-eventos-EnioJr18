import { AppError } from '../utils/appError.js';

export class ParticipantesService {
  constructor(repo) { this.repo = repo; }

  async criar({ nome, email }) {
    if (await this.repo.buscarPorEmail(email)) {
      throw new AppError('e-mail já cadastrado', 409);
    }

    const participante = await this.repo.criar({ nome, email });
    if (!participante) throw new AppError('e-mail já cadastrado', 409);
    return participante;
  }
}
