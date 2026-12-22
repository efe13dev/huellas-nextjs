import React from "react";

interface NewsTypeTagProps {
  type: string;
}

const URGENTE = "bg-primary text-primary-foreground";
const BUENA = "bg-mint";
const NORMAL = "bg-sky";

const STYLES: Record<string, string> = {
  urgente: URGENTE,
  perdido: "bg-yellow",
  encontrado: BUENA,
  adopción: BUENA,
};

const NewsTypeTag: React.FC<NewsTypeTagProps> = ({ type }) => (
  <span
    className={`poster px-2.5 pb-1 pt-1.5 text-xl leading-none tracking-normal ${STYLES[type.toLowerCase()] ?? NORMAL}`}
  >
    {type}
  </span>
);

export default NewsTypeTag;
