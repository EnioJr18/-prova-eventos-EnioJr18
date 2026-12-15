export class LocaisController {
  constructor(service) {
    this.service = service;
    this.listar = this.listar.bind(this);
    this.criar = this.criar.bind(this);
  }

  async listar(req, res, next) {
    try { res.status(200).json(await this.service.listar()); }
    catch (erro) { next(erro); }
  }

  async criar(req, res, next) {
    try { res.status(201).json(await this.service.criar(req.body)); }
    catch (erro) { next(erro); }
  }
}
