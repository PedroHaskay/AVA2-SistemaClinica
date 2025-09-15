<template>
  <div style="max-width:820px;margin:40px auto;padding:20px;">
    <h2>Painel Administrativo</h2>
    <p><router-link to="/agendamento">Novo agendamento</router-link></p>
    <ul v-if="agendamentos.length">
      <li v-for="ag in agendamentos" :key="ag._id" style="padding:8px 0;border-bottom:1px solid #eee">
        <strong>{{ ag.medicoNome }}</strong> — {{ new Date(ag.dataHora).toLocaleString() }}
        — Paciente: {{ ag.paciente?.nome || '—' }}
        — Chuva: {{ ag.previsaoChuva ? 'Vai chover ☔ leve um guarda-chuva' : 'Sem chuva prevista ☀️' }}
      </li>
    </ul>
    <p v-else>Nenhum agendamento.</p>
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue';
import api from '../services/api';
const agendamentos = ref([]);
onMounted(async () => {
  try { const res = await api.get('/agendamentos'); agendamentos.value = res.data; }
  catch (err) { alert(err.response?.data?.error || 'Erro ao carregar agendamentos'); }
});
</script>
