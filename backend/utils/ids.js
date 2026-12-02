/** Identificadores públicos: ObjectId do MongoDB (24 caracteres hexadecimais). */
const OBJECT_ID = /^[a-f\d]{24}$/i;

export const eObjectIdValido = (id) => OBJECT_ID.test(String(id ?? ""));
