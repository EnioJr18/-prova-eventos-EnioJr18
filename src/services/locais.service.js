export class LocaisService {
  constructor(repo) { this.repo = repo; }

  async listar() {
    return this.repo.listarTodos();
  }

  async criar({ nome, cidade }) {
    return this.repo.criar({ nome, cidade });
  }
}
