export class EventosController {
  constructor(service) {
    this.service = service;
    this.listarApi = this.listarApi.bind(this);
    this.criar = this.criar.bind(this);
    this.pagina = this.pagina.bind(this);
  }

  async listarApi(req, res, next) {
    try { res.status(200).json(await this.service.listar()); }
    catch (erro) { next(erro); }
  }

  async criar(req, res, next) {
    try { res.status(201).json(await this.service.criar(req.body)); }
    catch (erro) { next(erro); }
  }

  async pagina(req, res, next) {
    try {
      const eventos = await this.service.listar();
      res.status(200).render('eventos/index', { titulo: 'Eventos', eventos });
    } catch (erro) { next(erro); }
  }
}
