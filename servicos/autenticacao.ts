import api from './api';

export async function entrar(email: string, senha: string) {
  const resposta = await api.post('/login', {
    email: email,
    password: senha,
  });

  return resposta.data;
}

export async function cadastrar(
  nome: string,
  email: string,
  senha: string,
  confirmarSenha: string
) {
  const resposta = await api.post('/register', {
    name: nome,
    email: email,
    password: senha,
    password_confirmation: confirmarSenha,
  });

  return resposta.data;
}

export async function buscarUsuario(token: string) {
  const resposta = await api.get('/me', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return resposta.data;
}

export async function sair(token: string) {
  await api.post('/logout', null, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}