import styles from './PatientCard.module.css';

const RISCO_CONFIG = {
  alto: { label: 'Alto Risco', classe: 'alto' },
  medio: { label: 'Médio Risco', classe: 'medio' },
  baixo: { label: 'Baixo Risco', classe: 'baixo' },
};

export default function PatientCard({ paciente }) {
  const risco = RISCO_CONFIG[paciente.risco] || RISCO_CONFIG.medio;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.avatar}>
          {paciente.nome.charAt(0)}
        </div>
        <div className={styles.info}>
          <h3 className={styles.nome}>{paciente.nome}</h3>
          <p className={styles.detalhe}>
            {paciente.idade} anos &middot; {paciente.sexo === 'F' ? 'Feminino' : 'Masculino'}
          </p>
        </div>
        <span className={`${styles.badge} ${styles[risco.classe]}`}>
          {risco.label}
        </span>
      </div>
      <div className={styles.body}>
        <div className={styles.campo}>
          <span className={styles.label}>Diagnóstico</span>
          <span className={styles.value}>{paciente.diagnostico}</span>
        </div>
        <div className={styles.campo}>
          <span className={styles.label}>Telefone</span>
          <span className={styles.value}>{paciente.telefone}</span>
        </div>
        <div className={styles.campo}>
          <span className={styles.label}>Última Consulta</span>
          <span className={styles.value}>
            {new Date(paciente.ultimaConsulta).toLocaleDateString('pt-BR')}
          </span>
        </div>
      </div>
    </div>
  );
}
