/**
 * Handler de erro centralizado (Aula 13).
 * Toda resposta de erro segue: { type, message, details? }.
 */
const typeForStatus = (status) => {
  if (status === 400) return "validation_error";
  if (status === 401) return "unauthorized";
  if (status === 403) return "forbidden";
  if (status === 404) return "not_found";
  if (status === 409) return "conflict";
  return "internal_error";
};

export const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      type: "validation_error",
      message: "JSON inválido no corpo da requisição",
    });
  }

  const status = Number.isInteger(error.status) ? error.status : 500;

  if (status >= 500) {
    console.error(
      `[erro] ${req.method} ${req.originalUrl}`,
      error.stack ?? error.message,
    );
  }

  const body = {
    type: typeForStatus(status),
    message:
      status >= 500
        ? "Erro interno do servidor"
        : error.message || "Não foi possível concluir a requisição",
  };

  if (Array.isArray(error.errors) && error.errors.length > 0) {
    body.details = error.errors;
  }

  res.status(status).json(body);
};
