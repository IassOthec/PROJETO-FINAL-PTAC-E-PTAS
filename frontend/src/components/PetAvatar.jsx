import { useEffect, useState } from "react";
import { SpeciesIcon } from "./SpeciesBadge.jsx";

const FOTOS_POR_PET = {
  "67c0f7224830f27a61c29e8d": "/imagens/mel-golden-retriever.jpg",
  "fa56031f1fc4c416e0124ccc": "/imagens/thor-border-collie.jpg",
  "ee96f30d44197a06a7b94692": "/imagens/luna-siames.jpg",
  "81f0ae855f14019aae3806dd": "/imagens/simba-persa.jpg",
  "e7cba8da80cd4336ac72ad4b": "/imagens/nina-poodle.jpg",
  "6497ef2c070cba86ada0e774": "/imagens/kiwi-calopsita.jpg",
  "73e8fd7be4351cd6410de6ae": "/imagens/bidu-srd.jpg",
  "8864d132a324b9b736f748eb": "/imagens/amora-hamster-sirio.jpg",
  "965936742fbd91635f314485": "/imagens/fred-labrador.jpg",
  "19120a82908c5f56e1a1fdb9": "/imagens/pandora-srd.jpg",
  "a2afb006261fdae66bb24f54": "/imagens/zeca-srd.jpg",
  "3e6e4b771a9a55b9ddd0471e": "/imagens/pretinha-srd.jpg",
  "d683c642b9ade7c026bfaf09": "/imagens/millie-vira-lata.jpg",
  "0e6db0ee0798f231532dd356": "/imagens/mel-pug.webp",
  "12016e5288ffb900744932fa": "/imagens/milli-labrador.jpg",
};

const PetAvatar = ({ pet, size = "md" }) => {
  const [falhou, setFalhou] = useState(false);
  const foto = FOTOS_POR_PET[pet?.id];

  useEffect(() => {
    setFalhou(false);
  }, [pet?.id, foto]);

  return (
    <span
      className={`pet-avatar pet-avatar--${pet?.species ?? "outro"} pet-avatar--${size}`}
      aria-hidden="true"
    >
      {foto && !falhou ? (
        <img
          src={foto}
          alt=""
          className="pet-avatar__foto"
          loading="lazy"
          onError={() => setFalhou(true)}
        />
      ) : (
        <SpeciesIcon species={pet?.species} size={size === "lg" ? 32 : 20} />
      )}
    </span>
  );
};

export default PetAvatar;
