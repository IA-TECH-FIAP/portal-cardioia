# CardioIA Portal — Interface do CardioIA

Portal responsivo em React + Vite que simula a visualização de dados de pacientes
cardiológicos, agendamentos de consultas e métricas de risco.

## Integrantes

| Nome Completo | RM |
|---|---|
| Giulia Bugatti Fonseca | 562675 |
| Mahmod Ahmad Issa | 561426 |
| Matheus Cardoso Oliveira Lima | 565844 |
| Silas Fernandes de Souza Fonseca | 564246 |

## Vídeo de Demonstração

> **YouTube (não listado):** [Inserir link do vídeo aqui]

## Instalação e Execução

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173` no navegador.

## Credenciais de Acesso

- **E-mail:** `admin@cardioia.com`
- **Senha:** `123456`

## Estrutura do Projeto

```
src/
├── main.jsx                   # Ponto de entrada
├── App.jsx                    # Roteamento e layout principal
├── index.css                  # Estilos globais
├── contexts/
│   └── AuthContext.jsx        # Context API para autenticação simulada
├── components/
│   ├── PrivateRoute.jsx       # Proteção de rotas autenticadas
│   ├── Header.jsx             # Cabeçalho com navegação
│   ├── PatientCard.jsx        # Card de paciente com indicador de risco
│   └── StatsCard.jsx          # Card de métrica para o dashboard
├── pages/
│   ├── LoginPage.jsx          # Tela de login
│   ├── DashboardPage.jsx      # Painel com estatísticas gerais
│   ├── PacientesPage.jsx      # Listagem e filtro de pacientes
│   └── AgendamentoPage.jsx    # Formulário de agendamento com useReducer
├── services/
│   ├── authService.js         # Login/logout com JWT fake
│   └── apiService.js          # API simulada (pacientes, agendamentos)
└── data/
    └── pacientes.json         # Dados simulados de pacientes
```

## Funcionalidades

### Autenticação

- Login simulado com JWT fake armazenado no `localStorage`
- Proteção de rotas via `PrivateRoute` — redireciona para `/login` se não autenticado
- Contexto global com `AuthContext` usando `useContext`

### Dashboard

- Cards com total de pacientes, consultas agendadas e distribuição por risco
- Seção informativa sobre o projeto CardioIA

### Pacientes

- Listagem de 8 pacientes cardiológicos simulados
- Filtro por nível de risco (alto, médio, baixo)
- Busca por nome ou diagnóstico
- Cards com avatar, dados do paciente e badge de risco

### Agendamento

- Formulário com seleção de paciente, data, hora, tipo de consulta e observações
- Gerenciamento de estado com `useReducer` para lista de agendamentos
- Campos controlados com `useState`
- Lista de consultas agendadas com feedback visual

## Tecnologias

- React 18
- Vite
- React Router DOM v6
- CSS Modules
- Dados simulados (JSON local)

## Licença

Projeto acadêmico — FIAP 2026.
