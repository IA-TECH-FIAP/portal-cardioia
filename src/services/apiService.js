import pacientesData from '../data/pacientes.json';

export function buscarPacientes() {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...pacientesData]), 300);
  });
}

export function buscarPacientePorId(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const paciente = pacientesData.find((p) => p.id === id);
      if (paciente) resolve({ ...paciente });
      else reject(new Error('Paciente não encontrado'));
    }, 200);
  });
}

let agendamentosStorage = [];

export function buscarAgendamentos() {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...agendamentosStorage]), 200);
  });
}

export function criarAgendamento(agendamento) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const novo = { ...agendamento, id: Date.now() };
      agendamentosStorage.push(novo);
      resolve(novo);
    }, 300);
  });
}

export function getEstatisticas() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        totalPacientes: pacientesData.length,
        totalAgendamentos: agendamentosStorage.length,
        pacientesAltoRisco: pacientesData.filter((p) => p.risco === 'alto').length,
        pacientesMedioRisco: pacientesData.filter((p) => p.risco === 'medio').length,
        pacientesBaixoRisco: pacientesData.filter((p) => p.risco === 'baixo').length,
      });
    }, 200);
  });
}
