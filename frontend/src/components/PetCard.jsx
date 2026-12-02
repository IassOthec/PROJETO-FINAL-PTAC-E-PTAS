import { Archive, CalendarDays, Eye, Pencil } from "./Icones.jsx";
import {
  calculateAge,
  formatDate,
  formatPhone,
  getNextVisitStatus,
  SIZE_LABELS,
} from "../utils/format.js";
import PetAvatar from "./PetAvatar.jsx";
import SpeciesBadge from "./SpeciesBadge.jsx";

const PetCard = ({ pet, onSelect, onEdit, onArchive }) => {
  const visitStatus = getNextVisitStatus(pet.nextVisitAt);

  return (
    <article className="pet-card">
      <div className="pet-card__top">
        <PetAvatar pet={pet} size="lg" />

        <div className="pet-card__heading">
          <h3>{pet.name}</h3>
          <SpeciesBadge species={pet.species} />
        </div>

        <button
          type="button"
          className="icon-button icon-button--sm"
          onClick={() => onSelect?.(pet)}
          aria-label={`Ver ficha de ${pet.name}`}
          title={`Ver ficha de ${pet.name}`}
        >
          <Eye size={16} />
        </button>
      </div>

      <p className="pet-card__meta">
        {pet.breed || "Raça não informada"} ·{" "}
        {SIZE_LABELS[pet.size] ?? "Porte não informado"} ·{" "}
        {calculateAge(pet.birthDate)}
      </p>

      {visitStatus ? (
        <div className={`visit-badge visit-badge--${visitStatus.tone}`}>
          <CalendarDays size={14} />
          <span>
            Próximo retorno: {formatDate(pet.nextVisitAt)} · {visitStatus.label}
          </span>
        </div>
      ) : null}

      <dl className="pet-card__details">
        <div>
          <dt>Tutor</dt>
          <dd>{pet.tutor?.name}</dd>
        </div>
        <div>
          <dt>Contato</dt>
          <dd>{formatPhone(pet.tutor?.phone)}</dd>
        </div>
        <div>
          <dt>Cadastro</dt>
          <dd>{formatDate(pet.createdAt)}</dd>
        </div>
      </dl>

      <div className="pet-card__actions">
        <button
          type="button"
          className="button button--secondary button--sm"
          onClick={() => onEdit?.(pet)}
        >
          <Pencil size={14} />
          Editar
        </button>
        <button
          type="button"
          className="button button--ghost button--sm pet-card__delete"
          onClick={() => onArchive?.(pet)}
        >
          <Archive size={14} />
          Arquivar
        </button>
      </div>
    </article>
  );
};

export default PetCard;
