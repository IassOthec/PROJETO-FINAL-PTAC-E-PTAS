/**
 * Helper de API (Aula 07) — ÚNICO lugar do front que chama `fetch`.
 * Base URL centralizada, erros padronizados e suporte a AbortSignal.
 */
const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);

export const baseUrl = `${API_URL}/api/v1`;

/** Erro único para toda a aplicação (status + details da API). */
export class ApiError extends Error {
  constructor(status, message, details = []) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

/** Mensagens amigáveis por status HTTP (tratamento centralizado). */
export const mensagemPorStatus = (status, message) => {
  if (status === 0) {
    return "Não foi possível conectar à API. Verifique se o servidor está rodando.";
  }
  if (status === 400) return message || "Revise os dados enviados.";
  if (status === 401) return "Você precisa entrar para continuar.";
  if (status === 403) return "Você não tem permissão para esta ação.";
  if (status === 404) return "Item não encontrado.";
  if (status >= 500) return "A API encontrou um erro interno. Tente novamente.";
  return message || "Não foi possível concluir a requisição.";
};

async function requisicao(caminho, opcoes = {}) {
  const { body, headers, ...rest } = opcoes;
  const configuracoes = {
    ...rest,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...headers,
    },
  };

  if (body !== undefined) {
    configuracoes.body = JSON.stringify(body);
  }

  let response;

  try {
    response = await fetch(`${baseUrl}${caminho}`, configuracoes);
  } catch (error) {
    if (error?.name === "AbortError") {
      throw error;
    }
    throw new ApiError(0, mensagemPorStatus(0));
  }

  if (response.status === 204) {
    return null;
  }

  const resposta = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      response.status,
      mensagemPorStatus(response.status, resposta?.message),
      resposta?.details ?? [],
    );
  }

  return resposta;
}

export const apiGet = (caminho, opcoes = {}) =>
  requisicao(caminho, { ...opcoes, method: "GET" });

export const apiPost = (caminho, body, opcoes = {}) =>
  requisicao(caminho, { ...opcoes, method: "POST", body });

export const apiPut = (caminho, body, opcoes = {}) =>
  requisicao(caminho, { ...opcoes, method: "PUT", body });

export const apiDelete = (caminho, opcoes = {}) =>
  requisicao(caminho, { ...opcoes, method: "DELETE" });
