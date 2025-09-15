const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const cepService = require('../services/cepService');

function sign(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '12h' });
}

exports.register = async (req, res) => {
  try {
    const { nome, email, senha, endereco, role } = req.body;
    const existe = await User.findOne({ email });
    if (existe) return res.status(400).json({ error: 'Email já registrado' });
    const hash = await bcrypt.hash(senha, 10);

    const roleFinal = ["paciente", "secretario", "admin"].includes(role) ? role : "paciente";

    let enderecoFinal = undefined;
    if (endereco?.cep) {
      try {
        const viaCep = await cepService.fetchAddress(endereco.cep);
        enderecoFinal = {
          cep: endereco.cep,
          logradouro: viaCep.logradouro || endereco.logradouro || '',
          bairro: viaCep.bairro || endereco.bairro || '',
          cidade: viaCep.localidade || endereco.cidade || '',
          uf: viaCep.uf || endereco.uf || ''
        };
      } catch { enderecoFinal = endereco; }
    }

    const user = await User.create({ nome, email, senha: hash, endereco: enderecoFinal, role: roleFinal });
    const token = sign(user);
    res.status(201).json({ token, user: { id: user._id, nome: user.nome, email: user.email, role: user.role } });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Erro no servidor' }); }
};

exports.login = async (req, res) => {
  try {
    const { email, senha } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: 'Credenciais inválidas' });
    const ok = await bcrypt.compare(senha, user.senha);
    if (!ok) return res.status(401).json({ error: 'Credenciais inválidas' });
    const token = sign(user);
    res.json({ token, user: { id: user._id, nome: user.nome, email: user.email, role: user.role } });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Erro no servidor' }); }
};
