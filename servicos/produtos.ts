import api from './api';

export type DadosProduto = {
  nome: string;
  descricao: string;
  preco: number;
  estoque: number;
  imagem: string | null;
  categoria_id: number;
  destaque: boolean;
};

export type Produto = DadosProduto & {
  id: number;
  created_at: string;
  updated_at: string;
};

type ProdutoAPI = Omit<Produto, 'preco' | 'destaque'> & {
  preco: number | string;
  destaque: boolean | number;
};

// Padroniza os tipos retornados pela API
function formatarProduto(produto: ProdutoAPI): Produto {
  return {
    ...produto,
    preco: Number(produto.preco),
    destaque: Boolean(produto.destaque),
  };
}

// Lista todos os produtos
export async function listarProdutos(): Promise<Produto[]> {
  const resposta = await api.get<ProdutoAPI[]>('/gustavo/products');

  return resposta.data.map(formatarProduto);
}

// Busca um produto pelo ID
export async function buscarProduto(id: number): Promise<Produto> {
  const resposta = await api.get<ProdutoAPI>(`/gustavo/products/${id}`);

  return formatarProduto(resposta.data);
}

// Cadastra um novo produto
export async function criarProduto(dados: DadosProduto): Promise<Produto> {
  const resposta = await api.post<ProdutoAPI>('/gustavo/products', dados);

  return formatarProduto(resposta.data);
}

// Edita um produto existente
export async function editarProduto(
  id: number,
  dados: DadosProduto
): Promise<Produto> {
  const resposta = await api.put<ProdutoAPI>(
    `/gustavo/products/${id}`,
    dados
  );

  return formatarProduto(resposta.data);
}

// Exclui um produto
export async function excluirProduto(id: number) {
  await api.delete(`/gustavo/products/${id}`);
}