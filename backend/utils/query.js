/** Utilitários puros de consulta: usados pelos dois drivers de persistência. */

export const normalizarConsulta = (query = {}) => {
  const page = Number.parseInt(query.page, 10);
  const limit = Number.parseInt(query.limit, 10);
  const requestedSort = String(query.sort || "-createdAt");

  return {
    includeDeleted: ["true", "1"].includes(
      String(query.includeDeleted ?? "").trim().toLowerCase(),
    ),
    q: String(query.q ?? "").trim(),
    species: String(query.species ?? "").trim(),
    sort: /^-?(name|createdAt|updatedAt|species)$/.test(requestedSort)
      ? requestedSort
      : "-createdAt",
    page: Number.isFinite(page) && page > 0 ? page : 1,
    limit: Number.isFinite(limit) && limit > 0 ? Math.min(limit, 100) : 10,
  };
};

const normalize = (value) =>
  String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const comparar = (campo, sort) => {
  const direction = sort.startsWith("-") ? -1 : 1;

  return (first, second) => {
    const a = first[campo] ?? "";
    const b = second[campo] ?? "";
    const comparison = String(a).localeCompare(String(b), "pt-BR");

    return comparison * direction;
  };
};

export const aplicarConsulta = (itens, consulta) => {
  const { includeDeleted, q, species, sort, page, limit } = normalizarConsulta(
    consulta,
  );
  const termo = normalize(q);

  let visiveis = includeDeleted
    ? [...itens]
    : itens.filter((item) => !item.deletedAt);

  if (species) {
    visiveis = visiveis.filter((item) => item.species === species);
  }

  if (termo) {
    visiveis = visiveis.filter((item) =>
      normalize(
        [
          item.name,
          item.breed,
          item.tutor?.name,
          item.tutor?.phone,
          item.tutor?.email,
        ]
          .filter(Boolean)
          .join(" "),
      ).includes(termo),
    );
  }

  visiveis.sort(comparar(sort.replace("-", ""), sort));

  const total = visiveis.length;
  const inicio = (page - 1) * limit;

  return {
    data: visiveis.slice(inicio, inicio + limit),
    meta: {
      total,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  };
};
