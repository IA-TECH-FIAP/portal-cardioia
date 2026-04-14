import { useState, useReducer, useEffect } from 'react';
import { buscarPacientes, criarAgendamento, buscarAgendamentos } from '../services/apiService';
import styles from './AgendamentoPage.module.css';

const INITIAL_FORM = {
  pacienteId: '',
  data: '',
  hora: '',
  tipo: 'consulta',
  observacoes: '',
};

function agendamentoReducer(state, action) {
  switch (action.type) {
    case 'SET_AGENDAMENTOS':
      return action.payload;
    case 'ADD_AGENDAMENTO':
      return [...state, action.payload];
    default:
      return state;
  }
}

export default function AgendamentoPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [pacientes, setPacientes] = useState([]);
  const [agendamentos, dispatch] = useReducer(agendamentoReducer, []);
  const [mensagem, setMensagem] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    buscarPacientes().then(setPacientes);
    buscarAgendamentos().then((data) =>
      dispatch({ type: 'SET_AGENDAMENTOS', payload: data })
    );
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMensagem('');

    const paciente = pacientes.find((p) => p.id === Number(form.pacienteId));
    const novo = await criarAgendamento({
      ...form,
      pacienteNome: paciente?.nome || 'Desconhecido',
    });

    dispatch({ type: 'ADD_AGENDAMENTO', payload: novo });
    setMensagem('Agendamento realizado com sucesso!');
    setForm(INITIAL_FORM);
    setLoading(false);
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.pageTitle}>Agendamento de Consultas</h2>
      <p className={styles.pageDesc}>Agende consultas e exames cardiológicos</p>

      <div className={styles.layout}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <h3 className={styles.formTitle}>Nova Consulta</h3>

          {mensagem && <div className={styles.success}>{mensagem}</div>}

          <div className={styles.field}>
            <label htmlFor="pacienteId">Paciente</label>
            <select
              id="pacienteId"
              name="pacienteId"
              value={form.pacienteId}
              onChange={handleChange}
              required
            >
              <option value="">Selecione um paciente</option>
              {pacientes.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nome} — {p.diagnostico}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="data">Data</label>
              <input
                id="data"
                type="date"
                name="data"
                value={form.data}
                onChange={handleChange}
                required
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="hora">Horário</label>
              <input
                id="hora"
                type="time"
                name="hora"
                value={form.hora}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="tipo">Tipo</label>
            <select
              id="tipo"
              name="tipo"
              value={form.tipo}
              onChange={handleChange}
            >
              <option value="consulta">Consulta de Rotina</option>
              <option value="retorno">Retorno</option>
              <option value="eletrocardiograma">Eletrocardiograma</option>
              <option value="ecocardiograma">Ecocardiograma</option>
              <option value="teste_esforco">Teste de Esforço</option>
              <option value="emergencia">Emergência</option>
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="observacoes">Observações</label>
            <textarea
              id="observacoes"
              name="observacoes"
              rows="3"
              value={form.observacoes}
              onChange={handleChange}
              placeholder="Observações adicionais..."
            />
          </div>

          <button type="submit" className={styles.btn} disabled={loading}>
            {loading ? 'Agendando...' : 'Agendar Consulta'}
          </button>
        </form>

        <div className={styles.listSection}>
          <h3 className={styles.formTitle}>Consultas Agendadas</h3>
          {agendamentos.length === 0 ? (
            <p className={styles.empty}>Nenhuma consulta agendada ainda.</p>
          ) : (
            <ul className={styles.list}>
              {agendamentos.map((ag) => (
                <li key={ag.id} className={styles.listItem}>
                  <div className={styles.listMain}>
                    <strong>{ag.pacienteNome}</strong>
                    <span className={styles.tag}>{ag.tipo}</span>
                  </div>
                  <div className={styles.listDetail}>
                    {new Date(ag.data + 'T00:00:00').toLocaleDateString('pt-BR')} às {ag.hora}
                  </div>
                  {ag.observacoes && (
                    <div className={styles.listObs}>{ag.observacoes}</div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
