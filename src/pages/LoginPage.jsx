import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import styles from './LoginPage.module.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);
  const { entrar } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');
    setLoading(true);
    try {
      await entrar(email, senha);
      navigate('/');
    } catch {
      setErro('E-mail ou senha inválidos. Tente: admin@cardioia.com / 123456');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.brand}>
          <span className={styles.heartIcon}>&#9829;</span>
          <h1>CardioIA</h1>
          <p className={styles.subtitle}>Portal de Diagnóstico em Cardiologia</p>
        </div>

        {erro && <div className={styles.error}>{erro}</div>}

        <div className={styles.field}>
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            placeholder="admin@cardioia.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="senha">Senha</label>
          <input
            id="senha"
            type="password"
            placeholder="••••••"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
        </div>

        <button type="submit" className={styles.btn} disabled={loading}>
          {loading ? 'Entrando...' : 'Entrar'}
        </button>

        <p className={styles.hint}>
          Credenciais de demonstração:<br />
          <strong>admin@cardioia.com</strong> / <strong>123456</strong>
        </p>
      </form>
    </div>
  );
}
