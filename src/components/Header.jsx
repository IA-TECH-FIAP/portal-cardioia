import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import styles from './Header.module.css';

export default function Header() {
  const { usuario, sair } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    sair();
    navigate('/login');
  }

  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <span className={styles.heartIcon}>&#9829;</span>
        <h1 className={styles.title}>CardioIA</h1>
      </div>
      <nav className={styles.nav}>
        <NavLink to="/" className={({ isActive }) => isActive ? styles.active : ''}>
          Dashboard
        </NavLink>
        <NavLink to="/pacientes" className={({ isActive }) => isActive ? styles.active : ''}>
          Pacientes
        </NavLink>
        <NavLink to="/agendamento" className={({ isActive }) => isActive ? styles.active : ''}>
          Agendamento
        </NavLink>
      </nav>
      <div className={styles.userArea}>
        <span className={styles.userName}>{usuario?.nome}</span>
        <button onClick={handleLogout} className={styles.logoutBtn}>
          Sair
        </button>
      </div>
    </header>
  );
}
