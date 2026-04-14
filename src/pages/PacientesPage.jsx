import { useState, useEffect } from 'react';
import { buscarPacientes } from '../services/apiService';
import PatientCard from '../components/PatientCard';
import styles from './PacientesPage.module.css';

export default function PacientesPage() {
  const [pacientes, setPacientes] = useState([]);
  const [filtro, setFiltro] = useState('todos');
  const [busca, setBusca] = useState('');

  useEffect(() => {
    buscarPacientes().then(setPacientes);
  }, []);

  const pacientesFiltrados = pacientes.filter((p) => {
    const matchRisco = filtro === 'todos' || p.risco === filtro;
    const matchBusca =
      busca === '' ||
      p.nome.toLowerCase().includes(busca.toLowerCase()) ||
      p.diagnostico.toLowerCase().includes(busca.toLowerCase());
    return matchRisco && matchBusca;
  });

  return (
    <div className={styles.container}>
      <h2 className={styles.pageTitle}>Pacientes</h2>
      <p className={styles.pageDesc}>
        {pacientes.length} pacientes cadastrados no sistema
      </p>

      <div className={styles.filters}>
        <input
          type="text"
          placeholder="Buscar por nome ou diagnóstico..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className={styles.searchInput}
        />
        <div className={styles.filterBtns}>
          {['todos', 'alto', 'medio', 'baixo'].map((f) => (
            <button
              key={f}
              onClick={() => setFiltro(f)}
              className={`${styles.filterBtn} ${filtro === f ? styles.activeFilter : ''}`}
            >
              {f === 'todos' ? 'Todos' : f === 'alto' ? 'Alto Risco' : f === 'medio' ? 'Médio Risco' : 'Baixo Risco'}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.grid}>
        {pacientesFiltrados.map((p) => (
          <PatientCard key={p.id} paciente={p} />
        ))}
        {pacientesFiltrados.length === 0 && (
          <p className={styles.empty}>Nenhum paciente encontrado.</p>
        )}
      </div>
    </div>
  );
}
