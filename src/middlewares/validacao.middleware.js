const textoValido = valor => typeof valor === 'string' && valor.trim().length > 0;
const inteiroPositivo = valor =>
  Number.isInteger(valor) && valor > 0 && valor <= 2147483647;

function dataValida(valor) {
  if (typeof valor !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false;
  const data = new Date(valor + 'T00:00:00.000Z');
  return !Number.isNaN(data.getTime()) && data.toISOString().slice(0, 10) === valor;
}

function concluir(req, res, next, erros, dados) {
  if (erros.length) return res.status(400).json({ erros });
  req.body = dados;
  return next();
}

export function validarLocal(req, res, next) {
  const { nome, cidade } = req.body ?? {};
  const erros = [];
  if (!textoValido(nome)) erros.push('nome é obrigatório');
  if (!textoValido(cidade)) erros.push('cidade é obrigatória');
  return concluir(req, res, next, erros, {
    nome: textoValido(nome) ? nome.trim() : nome,
    cidade: textoValido(cidade) ? cidade.trim() : cidade
  });
}

export function validarEvento(req, res, next) {
  const { titulo, data, vagas, localId } = req.body ?? {};
  const erros = [];
  if (!textoValido(titulo)) erros.push('titulo é obrigatório');
  if (!dataValida(data)) erros.push('data deve ser uma data válida no formato AAAA-MM-DD');
  if (!inteiroPositivo(vagas)) erros.push('vagas deve ser um inteiro positivo');
  if (!inteiroPositivo(localId)) erros.push('localId deve ser um inteiro positivo');
  return concluir(req, res, next, erros, {
    titulo: textoValido(titulo) ? titulo.trim() : titulo, data, vagas, localId
  });
}

export function validarParticipante(req, res, next) {
  const { nome, email } = req.body ?? {};
  const erros = [];
  const emailNormalizado = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (!textoValido(nome)) erros.push('nome é obrigatório');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNormalizado)) erros.push('email inválido');
  return concluir(req, res, next, erros, {
    nome: textoValido(nome) ? nome.trim() : nome,
    email: emailNormalizado
  });
}

export function validarInscricao(req, res, next) {
  const { participanteId, eventoId } = req.body ?? {};
  const erros = [];
  if (!inteiroPositivo(participanteId)) erros.push('participanteId deve ser um inteiro positivo');
  if (!inteiroPositivo(eventoId)) erros.push('eventoId deve ser um inteiro positivo');
  return concluir(req, res, next, erros, { participanteId, eventoId });
}

export function validarId(req, res, next) {
  const id = Number(req.params.id);
  if (!/^\d+$/.test(req.params.id) || !inteiroPositivo(id)) {
    return res.status(400).json({ erros: ['id deve ser um inteiro positivo'] });
  }
  return next();
}
