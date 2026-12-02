import { usarMongo } from "../config/env.js";
import { PetsJsonModel } from "./pets.json.model.js";
import { PetsMongoModel } from "./pets.mongo.model.js";

/**
 * Fachada do model: o service não precisa saber qual driver está ativo.
 * Basta definir DATABASE_URL no .env para trocar JSON -> MongoDB Atlas.
 */
export const PetsModel = usarMongo ? PetsMongoModel : PetsJsonModel;

export const driverAtivo = usarMongo ? "mongodb" : "json";
