export class InscricoesController {
  constructor(service) {
    this.service = service;
    this.criar = this.criar.bind(this);
    this.listarPorEvento = this.listarPorEvento.bind(this);
  }

  async criar(req, res, next) {
    try { res.status(201).json(await this.service.inscrever(req.body)); }
    catch (erro) { next(erro); }
  }

  async listarPorEvento(req, res, next) {
    try {
      res.status(200).json(await this.service.listarPorEvento(Number(req.params.id)));
    } catch (erro) { next(erro); }
  }
}
