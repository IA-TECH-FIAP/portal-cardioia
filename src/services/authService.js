const FAKE_USER = {
  email: 'admin@cardioia.com',
  nome: 'Dr. Admin CardioIA',
  role: 'cardiologista',
};

const FAKE_PASSWORD = '123456';

function gerarTokenFake() {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(
    JSON.stringify({
      sub: '1',
      email: FAKE_USER.email,
      nome: FAKE_USER.nome,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 3600,
    })
  );
  const signature = btoa('fake-signature');
  return `${header}.${payload}.${signature}`;
}

export function login(email, senha) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === FAKE_USER.email && senha === FAKE_PASSWORD) {
        const token = gerarTokenFake();
        localStorage.setItem('cardioia_token', token);
        localStorage.setItem('cardioia_user', JSON.stringify(FAKE_USER));
        resolve({ token, user: FAKE_USER });
      } else {
        reject(new Error('Credenciais inválidas'));
      }
    }, 500);
  });
}

export function logout() {
  localStorage.removeItem('cardioia_token');
  localStorage.removeItem('cardioia_user');
}

export function getUsuarioSalvo() {
  const token = localStorage.getItem('cardioia_token');
  const user = localStorage.getItem('cardioia_user');
  if (token && user) {
    return { token, user: JSON.parse(user) };
  }
  return null;
}
