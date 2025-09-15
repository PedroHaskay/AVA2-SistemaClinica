<template>
  <div style="max-width:620px;margin:40px auto;padding:20px;border:1px solid #ddd;border-radius:12px;">
    <h2>Cadastro</h2>
    <form @submit.prevent="submit">
      <div class="grid" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <input v-model="nome" placeholder="Nome" />
        <select v-model="role">
          <option value="paciente">Paciente</option>
          <option value="secretario">Secretário</option>
        </select>
        <input v-model="email" placeholder="E-mail" />
        <input v-model="senha" type="password" placeholder="Senha" />
        <input v-model="cep" placeholder="CEP" @blur="buscarCep" />
        <input v-model="logradouro" placeholder="Rua" />
        <input v-model="bairro" placeholder="Bairro" />
        <input v-model="cidade" placeholder="Cidade" />
        <input v-model="uf" placeholder="UF" />
      </div>
      <button style="margin-top:12px">Cadastrar</button>
    </form>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import api from '../services/api';
import { useRouter } from 'vue-router';
const router = useRouter();
const nome = ref(''); const email = ref(''); const senha = ref('');
const role = ref('paciente');
const cep = ref(''); const logradouro = ref(''); const bairro = ref('');
const cidade = ref(''); const uf = ref('');
async function buscarCep() {
  const clean = cep.value.replace(/\D/g, ''); if (clean.length !== 8) return;
  try {
    const r = await fetch(`https://viacep.com.br/ws/${clean}/json/`);
    const d = await r.json();
    if (!d.erro) { logradouro.value = d.logradouro||''; bairro.value=d.bairro||''; cidade.value=d.localidade||''; uf.value=d.uf||''; }
  } catch(e){ console.error(e); }
}
async function submit() {
  try {
    const res = await api.post('/auth/register', {
      nome: nome.value, email: email.value, senha: senha.value, role: role.value,
      endereco: { cep: cep.value, logradouro: logradouro.value, bairro: bairro.value, cidade: cidade.value, uf: uf.value }
    });
    alert('Cadastro realizado!');
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('role', res.data.user.role);
    const r = res.data.user.role;
    router.push(r === 'admin' || r === 'secretario' ? '/admin' : '/agendamento');
  } catch (err) { alert(err.response?.data?.error || 'Erro no cadastro'); }
}
</script>
