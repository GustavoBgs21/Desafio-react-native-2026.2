import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import * as autenticacao from '../servicos/autenticacao';

type Usuario = {
  id: number;
  name: string;
  email: string;
};

type DadosContexto = {
  usuario: Usuario | null;
  token: string | null;
  carregando: boolean;
  autenticado: boolean;
  fazerLogin: (email: string, senha: string) => Promise<void>;
  fazerCadastro: (
    nome: string,
    email: string,
    senha: string,
    confirmarSenha: string
  ) => Promise<void>;
  sair: () => Promise<void>;
};

const ContextoAutenticacao = createContext<DadosContexto | null>(null);

export function ProvedorAutenticacao({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    recuperarSessao();
  }, []);

  // Verifica se existe uma sessão válida salva no celular
  async function recuperarSessao() {
    try {
      const tokenSalvo = await SecureStore.getItemAsync('token');

      if (tokenSalvo) {
        const resposta = await autenticacao.buscarUsuario(tokenSalvo);

        setUsuario(resposta.user);
        setToken(tokenSalvo);
      }
    } catch (erro) {
      if (axios.isAxiosError(erro) && erro.response?.status === 401) {
        await SecureStore.deleteItemAsync('token');
      }

      setUsuario(null);
      setToken(null);
    } finally {
      setCarregando(false);
    }
  }

  async function fazerLogin(email: string, senha: string) {
    const resposta = await autenticacao.entrar(email, senha);

    await SecureStore.setItemAsync('token', resposta.token);

    setUsuario(resposta.user);
    setToken(resposta.token);
  }

  async function fazerCadastro(
    nome: string,
    email: string,
    senha: string,
    confirmarSenha: string
  ) {
    const resposta = await autenticacao.cadastrar(
      nome,
      email,
      senha,
      confirmarSenha
    );

    await SecureStore.setItemAsync('token', resposta.token);

    setUsuario(resposta.user);
    setToken(resposta.token);
  }

  async function sair() {
    try {
      if (token) {
        await autenticacao.sair(token);
      }
    } finally {
      // Encerra a sessão local mesmo se o servidor estiver indisponível
      await SecureStore.deleteItemAsync('token');

      setUsuario(null);
      setToken(null);
    }
  }

  return (
    <ContextoAutenticacao.Provider
      value={{
        usuario,
        token,
        carregando,
        autenticado: usuario !== null && token !== null,
        fazerLogin,
        fazerCadastro,
        sair,
      }}
    >
      {children}
    </ContextoAutenticacao.Provider>
  );
}

export function usarAutenticacao() {
  const contexto = useContext(ContextoAutenticacao);

  if (!contexto) {
    throw new Error('Contexto de autenticação não encontrado.');
  }

  return contexto;
}