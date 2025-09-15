const mongoose = require("mongoose");

const enderecoSchema = new mongoose.Schema({
  cep: String, logradouro: String, bairro: String, cidade: String, uf: String
}, { _id: false });

const userSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  senha: { type: String, required: true },
  role: { type: String, enum: ["paciente", "secretario", "admin"], default: "paciente" },
  endereco: enderecoSchema
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
