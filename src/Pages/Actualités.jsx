import React, { useState } from "react";
import fallBack1 from "../assets/Filap_img/ImageWithFallback-1.png";
import fallBack2 from "../assets/Filap_img/ImageWithFallback-2.png";
import fallBack3 from "../assets/Filap_img/ImageWithFallback-3.png";
import fallBack4 from "../assets/Filap_img/ImageWithFallback-4.png";
import fallBack5 from "../assets/Filap_img/ImageWithFallback-5.png";

const Actualités = () => {
  const [filter, setFilter] = useState("TOUS");

  const acts = [
    {
      date: "5 Mars 2026",
      title: "Appel à candidatures pour les artistes",
      description:
        "Les artistes et troupes du monde entier sont invités à soumettre leur candidature.",
      type: "ANNONCE",
      img: fallBack2,
      color: "#8B1E2D",
    },
    {
      date: "28 Février 2026",
      title: "Nouveau partenariat avec l'UNESCO",
      description:
        "L'AAPAC renforce sa collaboration pour la sauvegarde du patrimoine immatériel.",
      type: "PARTENARIAT",
      img: fallBack1,
      color: "#2D5A3D",
    },
    {
      date: "15 Janvier 2026",
      title: "Le Sahara, berceau d'une culture vivante",
      description:
        "Un reportage exclusif sur les traditions artistiques sahariennes.",
      type: "PRESSE",
      color: "#000000",
      img: fallBack3,
    },
    {
      date: "10 Janvier 2026",
      title: "Ateliers d'artisanat ouverts au public",
      description:
        "Des maîtres artisans du Sahara animeront des ateliers interactifs de poterie, tissage et calligraphie pendant toute la durée du festival.",
      type: "ANNONCE",
      img: fallBack4,
      color: "#8B1E2D",
    },
    {
      date: "5 Décembre 2025",
      title: "Convention avec le Ministère de la Culture",
      description:
        "Signature d'une convention cadre entre l'AAPAC et le Ministère de la Culture pour le soutien institutionnel du FILAP.",
      type: "PARTENARIAT",
      color: "#2D5A3D",
      img: fallBack5,
    },
  ];

  const filteredActs =
    filter === "TOUS"
      ? acts
      : acts.filter((act) => act.type.toUpperCase() === filter);

  return (
    <div className="bg-[#FDFBF7] min-h-screen pb-20">
      <div className="flex flex-col items-center gap-4 pt-24 md:pt-32 pb-12 md:pb-16 text-center px-6">
        <p className="text-xs md:text-sm font-bold tracking-[0.3em] uppercase text-[#C6A75E]">
          Blog & Nouvelles
        </p>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A]">
          Actualités du festival
        </h1>
        <div className="w-16 md:w-20 h-1 bg-[#8B1E2D] mt-2"></div>
      </div>

      <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12 md:mb-16 px-6">
        {["TOUS", "ANNONCE", "PARTENARIAT", "PRESSE"].map((category) => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            className={`px-6 md:px-8 py-2 md:py-3 rounded-full text-[10px] md:text-xs font-bold tracking-widest transition-all duration-300 border
            ${
              filter === category
                ? "bg-[#8B1E2D] text-white border-[#8B1E2D] shadow-lg shadow-[#8B1E2D]/20"
                : "bg-white text-gray-500 border-gray-100 hover:border-[#C6A75E] hover:text-[#C6A75E]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
        {filteredActs.map((act, index) => (
          <div
            key={index}
            className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col"
          >
            <div className="relative overflow-hidden h-56 md:h-64">
              <img
                src={act.img}
                alt={act.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div
                style={{ backgroundColor: act.color }}
                className="absolute top-4 left-4 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full"
              >
                {act.type}
              </div>
            </div>

            <div className="p-6 md:p-8 flex flex-col flex-grow gap-3 md:gap-4">
              <span className="text-[#C6A75E] text-[10px] md:text-xs font-semibold uppercase tracking-wider">
                {act.date}
              </span>

              <h2 className="text-lg md:text-xl font-bold text-[#1A1A1A] group-hover:text-[#8B1E2D] transition-colors line-clamp-2">
                {act.title}
              </h2>

              <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                {act.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Actualités;