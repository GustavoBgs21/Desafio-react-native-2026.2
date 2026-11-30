import api from './api';

export type Categoria = {
  id: number;
  nome: string;
  created_at: string;
  updated_at: string;
};

// Lista todas as categorias
export async function listarCategorias(): Promise<Categoria[]> {
  const resposta = await api.get<Categoria[]>('/gustavo/categories');

  return resposta.data;
}

// Busca uma categoria pelo ID
export async function buscarCategoria(id: number): Promise<Categoria> {
  const resposta = await api.get<Categoria>(`/gustavo/categories/${id}`);

  return resposta.data;
}

// Cadastra uma categoria
export async function criarCategoria(nome: string): Promise<Categoria> {
  const resposta = await api.post<Categoria>('/gustavo/categories', {
    nome: nome,
  });

  return resposta.data;
}

// Edita uma categoria
export async function editarCategoria(
  id: number,
  nome: string
): Promise<Categoria> {
  const resposta = await api.put<Categoria>(`/gustavo/categories/${id}`, {
    nome: nome,
  });

  return resposta.data;
}

// Exclui uma categoria
export async function excluirCategoria(id: number) {
  await api.delete(`/gustavo/categories/${id}`);
}