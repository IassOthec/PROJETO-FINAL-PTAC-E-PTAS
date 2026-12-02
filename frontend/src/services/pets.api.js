import { apiDelete, apiGet, apiPost, apiPut } from "../api.js";

const query = (params = {}) => {
  const search = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      search.set(key, String(value));
    }
  });

  const serialized = search.toString();
  return serialized ? `?${serialized}` : "";
};

/**
 * GET /pets devolve o envelope { data, meta }. O helper devolve `data`
 * para a lista e `meta` para a paginação da API.
 */
export const listarPets = async (params = {}, opcoes = {}) => {
  const resposta = await apiGet(`/pets${query(params)}`, opcoes);
  const itens = resposta?.data ?? [];

  return { data: itens, meta: resposta?.meta ?? null };
};

export const buscarPet = (id) =>
  apiGet(`/pets/${encodeURIComponent(id)}`);

export const criarPet = (dados) => apiPost("/pets", dados);

export const atualizarPet = (id, dados) =>
  apiPut(`/pets/${encodeURIComponent(id)}`, dados);

export const excluirPet = (id) =>
  apiDelete(`/pets/${encodeURIComponent(id)}`);

export const restaurarPet = (id) =>
  apiPost(`/pets/${encodeURIComponent(id)}/restore`);
