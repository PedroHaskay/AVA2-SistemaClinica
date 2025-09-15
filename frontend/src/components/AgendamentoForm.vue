<template>
  <div style="max-width:620px;margin:40px auto;padding:20px;border:1px solid #ddd;border-radius:12px;">
    <h2>Agendamento</h2>
    <form @submit.prevent="submit">
      <input v-model="medicoNome" placeholder="Nome do médico" style="width:100%;padding:8px;margin:6px 0" />
      <input type="datetime-local" v-model="dataHora" style="width:100%;padding:8px;margin:6px 0" />
      <div style="display:flex;gap:8px">
        <input v-model="cidade" placeholder="Cidade" style="flex:1;padding:8px;margin:6px 0" />
        <input v-model="uf" placeholder="UF" maxlength="2" style="width:80px;padding:8px;margin:6px 0" />
      </div>
      <textarea v-model="observacoes" placeholder="Observações" style="width:100%;padding:8px;margin:6px 0"></textarea>
      <button>Criar Agendamento</button>
    </form>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import api from '../services/api';
const medicoNome = ref(''); const dataHora = ref('');
const cidade = ref(''); const uf = ref(''); const observacoes = ref('');
async function submit() {
  try {
    const res = await api.post('/agendamentos', { medicoNome: medicoNome.value, dataHora: dataHora.value, cidade: cidade.value, uf: uf.value, observacoes: observacoes.value });
    alert(res.data.mensagem || 'Criado');
    medicoNome.value = dataHora.value = cidade.value = uf.value = observacoes.value = '';
  } catch (err) { alert(err.response?.data?.error || 'Erro ao criar agendamento'); }
}
</script>
