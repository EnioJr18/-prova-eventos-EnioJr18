export class ParticipantesController {
  constructor(service) {
    this.service = service;
    this.criar = this.criar.bind(this);
  }

  async criar(req, res, next) {
    try { res.status(201).json(await this.service.criar(req.body)); }
    catch (erro) { next(erro); }
  }
}
