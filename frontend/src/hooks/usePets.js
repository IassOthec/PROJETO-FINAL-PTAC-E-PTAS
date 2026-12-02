import { useCallback, useEffect, useState } from "react";
import { ApiError } from "../api.js";
import {
  atualizarPet,
  criarPet,
  excluirPet,
  listarPets,
  restaurarPet,
} from "../services/pets.api.js";

const friendlyMessage = (error) => {
  if (error instanceof ApiError) {
    return error.message;
  }

  return "Não foi possível carregar os pets.";
};

export const ehAbortError = (error) => error?.name === "AbortError";

/**
 * Estados da listagem (Aulas 03/04/11) e mutações que atualizam o estado
 * local sem refazer o GET (Aulas 05/06).
 */
export const usePets = () => {
  const [pets, setPets] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [online, setOnline] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const carregar = async () => {
      setLoading(true);

      try {
        const resposta = await listarPets(
          { includeDeleted: true, limit: 100, sort: "-createdAt" },
          { signal: controller.signal },
        );

        setPets(resposta.data);
        setMeta(resposta.meta);
        setError(null);
        setOnline(true);
      } catch (requestError) {
        if (!ehAbortError(requestError)) {
          setError(friendlyMessage(requestError));
          setPets([]);
          setOnline(false);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    carregar();

    return () => controller.abort();
  }, []);

  const criar = async (payload) => {
    const criado = await criarPet(payload);
    setPets((atual) => [criado, ...atual]);
    setMeta((atual) => (atual ? { ...atual, total: atual.total + 1 } : atual));
    return criado;
  };

  const atualizar = async (id, payload) => {
    const atualizado = await atualizarPet(id, payload);
    setPets((atual) => atual.map((pet) => (pet.id === id ? atualizado : pet)));
    return atualizado;
  };

  const remover = async (id) => {
    await excluirPet(id);
    setPets((atual) => atual.filter((pet) => pet.id !== id));
    setMeta((atual) => (atual ? { ...atual, total: atual.total - 1 } : atual));
  };

  const restaurar = async (id) => {
    const restaurado = await restaurarPet(id);
    setPets((atual) => atual.map((pet) => (pet.id === id ? restaurado : pet)));
    return restaurado;
  };

  const recarregar = useCallback(async () => {
    setLoading(true);

    try {
      const resposta = await listarPets({
        includeDeleted: true,
        limit: 100,
        sort: "-createdAt",
      });
      setPets(resposta.data);
      setMeta(resposta.meta);
      setError(null);
      setOnline(true);
    } catch (requestError) {
      setError(friendlyMessage(requestError));
      setOnline(false);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    pets,
    meta,
    loading,
    error,
    online,
    criar,
    atualizar,
    remover,
    restaurar,
    recarregar,
  };
};
