import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import PetFormModal from "./PetFormModal.jsx";

const submitForm = () =>
  fireEvent.submit(document.getElementById("pet-form"));

describe("PetFormModal (validação sem API)", () => {
  it("mostra mensagens amigáveis e não envia o formulário vazio", () => {
    const onSubmit = vi.fn();

    render(<PetFormModal open pet={null} onSubmit={onSubmit} onClose={vi.fn()} />);
    submitForm();

    expect(
      screen.getByText("Revise os campos destacados antes de continuar."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Informe o nome do pet (mínimo 2 caracteres)."),
    ).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("envia os dados controlados quando o formulário é válido", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <PetFormModal open pet={null} onSubmit={onSubmit} onClose={vi.fn()} />,
    );

    fireEvent.change(screen.getByPlaceholderText("Ex.: Mel"), {
      target: { value: "Mel" },
    });
    fireEvent.change(screen.getByPlaceholderText("Ex.: Golden Retriever"), {
      target: { value: "Pug" },
    });

    const tutorName = screen.getByPlaceholderText("Ex.: Ana Beatriz Souza");
    const tutorPhone = screen.getByPlaceholderText("(67) 99999-9999");

    fireEvent.change(tutorName, { target: { value: "Ana Souza" } });
    fireEvent.change(tutorPhone, { target: { value: "(67) 99999-9999" } });
    submitForm();

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit.mock.calls[0][0]).toMatchObject({
      name: "Mel",
      breed: "Pug",
      species: "cao",
      size: "pequeno",
      tutor: { name: "Ana Souza", phone: "(67) 99999-9999" },
    });
  });
});
