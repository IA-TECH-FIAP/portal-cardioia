import { useState, useEffect } from 'react';
import { getEstatisticas } from '../services/apiService';
import StatsCard from '../components/StatsCard';
import styles from './DashboardPage.module.css';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getEstatisticas().then(setStats);
  }, []);

  if (!stats) return <div className="loading">Carregando dashboard...</div>;

  return (
    <div className={styles.container}>
      <h2 className={styles.pageTitle}>Dashboard</h2>
      <p className={styles.pageDesc}>Visão geral do sistema CardioIA</p>

      <div className={styles.grid}>
        <StatsCard titulo="Total de Pacientes" valor={stats.totalPacientes} variante="primary" />
        <StatsCard titulo="Consultas Agendadas" valor={stats.totalAgendamentos} variante="primary" />
        <StatsCard titulo="Alto Risco" valor={stats.pacientesAltoRisco} variante="danger" />
        <StatsCard titulo="Médio Risco" valor={stats.pacientesMedioRisco} variante="warning" />
        <StatsCard titulo="Baixo Risco" valor={stats.pacientesBaixoRisco} variante="success" />
      </div>

      <div className={styles.infoSection}>
        <h3>Sobre o CardioIA</h3>
        <p>
          O CardioIA é uma plataforma de simulação para diagnóstico assistido por
          Inteligência Artificial em cardiologia. Este portal permite visualizar
          dados de pacientes, agendar consultas e acompanhar métricas de risco
          cardiovascular.
        </p>
        <p>
          <strong>Fase 2</strong> — Diagnóstico Automatizado: IA no Estetoscópio Digital
        </p>
      </div>
    </div>
  );
}
