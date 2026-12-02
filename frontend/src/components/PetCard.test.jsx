import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import PetCard from "./PetCard.jsx";

const pet = {
  id: "672a1f9c8e4b3d2a1c0b9e77",
  name: "Mel",
  species: "cao",
  breed: "Pug",
  size: "pequeno",
  birthDate: "2024-01-15",
  createdAt: "2026-11-01T10:00:00.000Z",
  tutor: {
    name: "Ana Souza",
    phone: "67999999999",
    email: "ana@email.com",
  },
};

describe("PetCard (componente sem API)", () => {
  it("renderiza os campos do pet no cartão", () => {
    render(<PetCard pet={pet} />);

    expect(screen.getByText("Mel")).toBeInTheDocument();
    expect(screen.getByText(/Pug/)).toBeInTheDocument();
    expect(screen.getByText("Ana Souza")).toBeInTheDocument();
    expect(screen.getByText("(67) 99999-9999")).toBeInTheDocument();
    expect(screen.getByText(/Cão/i)).toBeInTheDocument();
  });

  it("dispara as ações de editar e arquivar", () => {
    const onEdit = vi.fn();
    const onArchive = vi.fn();
    const onSelect = vi.fn();

    render(
      <PetCard
        pet={pet}
        onEdit={onEdit}
        onArchive={onArchive}
        onSelect={onSelect}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /Editar/i }));
    fireEvent.click(screen.getByRole("button", { name: /Arquivar/i }));
    fireEvent.click(screen.getByRole("button", { name: /Ver ficha de Mel/i }));

    expect(onEdit).toHaveBeenCalledWith(pet);
    expect(onArchive).toHaveBeenCalledWith(pet);
    expect(onSelect).toHaveBeenCalledWith(pet);
  });
});
