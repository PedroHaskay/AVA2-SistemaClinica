<template>
  <div class="admin-container">
    <h1>Painel Administrativo</h1>

    <section>
      <h2>Usuários</h2>
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Função</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user._id">
            <td>{{ user.nome }}</td>
            <td>{{ user.email }}</td>
            <td>{{ user.role }}</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section>
      <h2>Agendamentos</h2>
      <table>
        <thead>
          <tr>
            <th>Paciente</th>
            <th>Médico</th>
            <th>Data/Hora</th>
            <th>Previsão de Chuva</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="ag in agendamentos" :key="ag._id">
            <td>{{ ag.paciente?.nome }} ({{ ag.paciente?.email }})</td>
            <td>{{ ag.medicoNome }}</td>
            <td>{{ new Date(ag.dataHora).toLocaleString() }}</td>
            <td>{{ ag.previsaoChuva ? 'Sim' : 'Não' }}</td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'AdminDashboard',
  data() {
    return {
      users: [],
      agendamentos: []
    }
  },
  async mounted() {
    try {
      const token = localStorage.getItem('token')
      const config = { headers: { Authorization: `Bearer ${token}` } }

      const resUsers = await axios.get('http://localhost:4000/api/admin/usuarios', config)
      this.users = resUsers.data

      const resAg = await axios.get('http://localhost:4000/api/admin/agendamentos', config)
      this.agendamentos = resAg.data
    } catch (err) {
      console.error('Erro ao carregar painel admin:', err)
      alert('Acesso negado ou erro de conexão')
      this.$router.push('/login')
    }
  }
}
</script>

<style scoped>
.admin-container {
  max-width: 900px;
  margin: auto;
  padding: 20px;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 30px;
}
th, td {
  border: 1px solid #ddd;
  padding: 8px;
}
th {
  background: #f4f4f4;
}
</style>