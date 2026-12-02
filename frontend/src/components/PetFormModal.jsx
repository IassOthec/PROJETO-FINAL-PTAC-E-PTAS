import { useEffect, useState } from "react";
import {
  AlertCircle,
  CalendarDays,
  Check,
  Loader2,
  MessageSquareText,
  PawPrint,
  Pencil,
  Plus,
  Users,
} from "./Icones.jsx";
import { ApiError } from "../api.js";
import {
  SIZE_OPTIONS,
  SPECIES_OPTIONS,
  todayISO,
} from "../utils/format.js";
import { paraPayload, validarPet } from "../utils/validacao.js";
import Modal from "./Modal.jsx";

const EMPTY_FORM = {
  name: "",
  species: "cao",
  breed: "",
  size: "pequeno",
  birthDate: "",
  nextVisitAt: "",
  tutor: {
    name: "",
    phone: "",
    email: "",
  },
  notes: "",
};

const toFormValues = (pet) =>
  pet
    ? {
        name: pet.name,
        species: pet.species,
        breed: pet.breed ?? "",
        size: pet.size,
        birthDate: pet.birthDate ?? "",
        nextVisitAt: pet.nextVisitAt ?? "",
        tutor: {
          name: pet.tutor.name,
          phone: pet.tutor.phone,
          email: pet.tutor.email ?? "",
        },
        notes: pet.notes ?? "",
      }
    : EMPTY_FORM;

const Field = ({ label, hint, required, error, className = "", children }) => (
  <label className={`field ${className} ${error ? "has-error" : ""}`}>
    <span className="field__label">
      {label}
      {required ? <em>*</em> : null}
      {hint ? <small>{hint}</small> : null}
    </span>
    {children}
    {error ? <span className="field__error">{error}</span> : null}
  </label>
);

const PetFormModal = ({ open, pet, onClose, onSubmit }) => {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const isEditing = Boolean(pet);

  useEffect(() => {
    if (!open) {
      return;
    }

    setValues(pet ? toFormValues(pet) : EMPTY_FORM);
    setErrors({});
    setFormError(null);
    setSubmitting(false);
  }, [open, pet]);

  const clearError = (field) => {
    setErrors((current) => {
      if (!current[field]) {
        return current;
      }

      const next = { ...current };
      delete next[field];
      return next;
    });
    setFormError(null);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    clearError(name);
  };

  const handleTutorChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({
      ...current,
      tutor: { ...current.tutor, [name]: value },
    }));
    clearError(`tutor.${name}`);
  };

  const handleClose = () => {
    if (!submitting) {
      onClose();
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitting) {
      return;
    }

    const nextErrors = validarPet(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setFormError("Revise os campos destacados antes de continuar.");
      return;
    }

    const payload = paraPayload(values);

    setSubmitting(true);
    setFormError(null);

    try {
      await onSubmit(payload);
      onClose();
    } catch (submitError) {
      if (
        submitError instanceof ApiError &&
        submitError.status === 400 &&
        submitError.details?.length > 0
      ) {
        const mapped = {};

        for (const detail of submitError.details) {
          mapped[detail.field] = detail.message;
        }

        setErrors(mapped);
        setFormError("A API recusou alguns campos. Confira os destaques.");
      } else {
        setFormError(
          submitError?.message || "Não foi possível salvar o pet.",
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={isEditing ? `Editar ${pet.name}` : "Novo pet"}
      description={
        isEditing
          ? "Atualize a ficha do pet e os dados do tutor."
          : "Cadastre um novo pet e o contato do tutor responsável."
      }
      icon={isEditing ? Pencil : PawPrint}
      size="lg"
      footer={
        <>
          <button
            type="button"
            className="button button--ghost"
            onClick={handleClose}
            disabled={submitting}
          >
            Cancelar
          </button>
          <button
            type="submit"
            form="pet-form"
            className="button button--primary"
            disabled={submitting}
          >
            {submitting ? (
              <Loader2 size={16} className="spin" />
            ) : isEditing ? (
              <Check size={16} />
            ) : (
              <Plus size={16} />
            )}
            {submitting
              ? "Salvando..."
              : isEditing
                ? "Salvar alterações"
                : "Cadastrar pet"}
          </button>
        </>
      }
    >
      <form id="pet-form" className="pet-form" onSubmit={handleSubmit} noValidate>
        <section className="form-section">
          <div className="form-section__title">
            <span className="form-section__icon">
              <PawPrint size={18} />
            </span>
            <div>
              <h3>Dados do pet</h3>
              <p>Informações principais do animal.</p>
            </div>
          </div>

          <div className="form-grid">
            <Field
              label="Nome do pet"
              required
              error={errors.name}
              className="field--full"
            >
              <input
                type="text"
                name="name"
                value={values.name}
                onChange={handleChange}
                placeholder="Ex.: Mel"
                maxLength={60}
                autoFocus
                aria-invalid={Boolean(errors.name)}
              />
            </Field>

            <Field label="Espécie" required error={errors.species}>
              <select
                name="species"
                value={values.species}
                onChange={handleChange}
                aria-invalid={Boolean(errors.species)}
              >
                {SPECIES_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Porte" required error={errors.size}>
              <select
                name="size"
                value={values.size}
                onChange={handleChange}
                aria-invalid={Boolean(errors.size)}
              >
                {SIZE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Raça" hint="Opcional" error={errors.breed}>
              <input
                type="text"
                name="breed"
                value={values.breed}
                onChange={handleChange}
                placeholder="Ex.: Golden Retriever"
                maxLength={60}
              />
            </Field>

            <Field
              label="Nascimento"
              hint="Opcional"
              error={errors.birthDate}
            >
              <span className="input-with-icon">
                <CalendarDays size={16} />
                <input
                  type="date"
                  name="birthDate"
                  value={values.birthDate}
                  onChange={handleChange}
                  max={todayISO()}
                  aria-invalid={Boolean(errors.birthDate)}
                />
              </span>
            </Field>

            <Field
              label="Próximo retorno"
              hint="Opcional · vacina ou retorno"
              error={errors.nextVisitAt}
            >
              <span className="input-with-icon">
                <CalendarDays size={16} />
                <input
                  type="date"
                  name="nextVisitAt"
                  value={values.nextVisitAt}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.nextVisitAt)}
                />
              </span>
            </Field>
          </div>
        </section>

        <section className="form-section">
          <div className="form-section__title">
            <span className="form-section__icon form-section__icon--peach">
              <Users size={18} />
            </span>
            <div>
              <h3>Dados do tutor</h3>
              <p>Quem cuida e responde pelo pet.</p>
            </div>
          </div>

          <div className="form-grid">
            <Field
              label="Nome do tutor"
              required
              error={errors["tutor.name"]}
              className="field--full"
            >
              <input
                type="text"
                name="name"
                value={values.tutor.name}
                onChange={handleTutorChange}
                placeholder="Ex.: Ana Beatriz Souza"
                maxLength={80}
                aria-invalid={Boolean(errors["tutor.name"])}
              />
            </Field>

            <Field
              label="Telefone"
              required
              hint="Com DDD"
              error={errors["tutor.phone"]}
            >
              <input
                type="tel"
                name="phone"
                value={values.tutor.phone}
                onChange={handleTutorChange}
                placeholder="(67) 99999-9999"
                maxLength={20}
                aria-invalid={Boolean(errors["tutor.phone"])}
              />
            </Field>

            <Field
              label="E-mail"
              hint="Opcional"
              error={errors["tutor.email"]}
            >
              <input
                type="email"
                name="email"
                value={values.tutor.email}
                onChange={handleTutorChange}
                placeholder="tutor@email.com"
                maxLength={120}
                aria-invalid={Boolean(errors["tutor.email"])}
              />
            </Field>
          </div>
        </section>

        <section className="form-section">
          <div className="form-section__title">
            <span className="form-section__icon form-section__icon--blue">
              <MessageSquareText size={18} />
            </span>
            <div>
              <h3>Observações</h3>
              <p>Alergias, preferências e cuidados especiais.</p>
            </div>
          </div>

          <div className="form-grid">
            <Field
              label="Anotações"
              hint="Opcional · até 500 caracteres"
              error={errors.notes}
              className="field--full"
            >
              <textarea
                name="notes"
                value={values.notes}
                onChange={handleChange}
                rows={3}
                maxLength={500}
                placeholder="Ex.: Alergia a frango, prefere secagem natural..."
              />
            </Field>
          </div>
        </section>

        {formError ? (
          <div className="form-alert" role="alert">
            <AlertCircle size={17} />
            <span>{formError}</span>
          </div>
        ) : null}
      </form>
    </Modal>
  );
};

export default PetFormModal;
