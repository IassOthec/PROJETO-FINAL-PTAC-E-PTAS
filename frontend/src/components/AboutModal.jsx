import {
  CheckCircle2,
  ChevronRight,
  Database,
  FileJson,
  Layers,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "./Icones.jsx";
import Modal from "./Modal.jsx";

const FLOW = [
  { name: "React", detail: "useState + useEffect + AbortController" },
  { name: "api.js", detail: "Único fetch, base URL e erros" },
  { name: "Routes", detail: "Versionadas em /api/v1" },
  { name: "Controllers", detail: "Envelope { data, meta }" },
  { name: "Prisma", detail: "MongoDB Atlas com soft delete" },
];

const FEATURES = [
  "CRUD completo via GET, POST, PUT e DELETE",
  "Busca no cliente com função pura testável",
  "Validação no formulário, sem chamar a API",
  "Lista atualizada por estado, sem refazer GET",
  "Testes com Vitest e React Testing Library",
  "Erros padronizados { type, message, details }",
];

const ENDPOINTS = [
  { method: "GET", path: "/api/v1/pets", detail: "Lista com data + meta" },
  { method: "GET", path: "/api/v1/pets/:id", detail: "Detalhe de um pet" },
  { method: "POST", path: "/api/v1/pets", detail: "Cadastra um pet" },
  { method: "PUT", path: "/api/v1/pets/:id", detail: "Atualiza um pet" },
  { method: "DELETE", path: "/api/v1/pets/:id", detail: "Arquiva um pet" },
  { method: "POST", path: "/api/v1/pets/:id/restore", detail: "Restaura um pet" },
];

const AboutModal = ({ open, onClose }) => (
  <Modal
    open={open}
    onClose={onClose}
    title="Sobre o projeto"
    description="PetCare · PTAS3 (API) + PTAC4 (front)"
    icon={Sparkles}
    size="lg"
    footer={
      <button type="button" className="button button--primary" onClick={onClose}>
        Entendi
      </button>
    }
  >
    <div className="about">
      <p className="about__intro">
        O PetCare é um sistema de gestão para Pet Shop. Ele entrega o CRUD de
        <strong> pets</strong> em uma API REST organizada em camadas, com
        validação zod, Prisma/MongoDB e um painel React que consome o mesmo
        tema das Aulas 01 a 11 de PTAC.
      </p>

      <section className="about__section">
        <h3>
          <Workflow size={17} />
          Arquitetura em camadas
        </h3>

        <div className="about-flow">
          {FLOW.map((step, index) => (
            <div className="about-flow__item" key={step.name}>
              <div className="about-flow__step">
                <span>{index + 1}</span>
                <strong>{step.name}</strong>
                <small>{step.detail}</small>
              </div>
              {index < FLOW.length - 1 ? (
                <ChevronRight size={16} className="about-flow__arrow" />
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <section className="about__section">
        <h3>
          <CheckCircle2 size={17} />
          O que foi entregue
        </h3>
        <ul className="about__features">
          {FEATURES.map((feature) => (
            <li key={feature}>
              <CheckCircle2 size={15} />
              {feature}
            </li>
          ))}
        </ul>
      </section>

      <section className="about__section">
        <h3>
          <FileJson size={17} />
          Endpoints da API
        </h3>
        <div className="endpoint-list">
          {ENDPOINTS.map((endpoint) => (
            <div className="endpoint" key={`${endpoint.method}-${endpoint.path}`}>
              <span className={`method method--${endpoint.method.toLowerCase()}`}>
                {endpoint.method}
              </span>
              <code>{endpoint.path}</code>
              <span>{endpoint.detail}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="about__notes">
        <div>
          <Layers size={16} />
          <span>React + Vite no front, Express + zod + Prisma no back.</span>
        </div>
        <div>
          <Database size={16} />
          <span>
            O cliente HTTP centralizado (Aula 07) concentra URL, headers e
            erros.
          </span>
        </div>
        <div>
          <ShieldCheck size={16} />
          <span>
            O DELETE é um soft delete: o registro ganha <code>deletedAt</code>{" "}
            e pode ser restaurado.
          </span>
        </div>
      </div>
    </div>
  </Modal>
);

export default AboutModal;
