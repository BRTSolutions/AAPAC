import React from "react";
import bgImage from "../assets/Filap_img/ImageWithFallback-9.png";
import bgImage2 from "../assets/Filap_img/ImageWithFallback-7.png";

const Propos = () => {
  return (
    <section className="py-16 md:py-20 px-4 sm:px-6 md:px-12 lg:px-20 bg-white space-y-24 md:space-y-32" id="propos">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-24">

        <div className="w-full lg:w-1/2">
          <img
            src={bgImage}
            alt="Patrimoine vivant"
            className="rounded-2xl w-full h-[300px] sm:h-[400px] md:h-[500px] object-cover shadow-2xl"
          />
        </div>

        <div className="w-full lg:w-1/2 flex flex-col gap-5 md:gap-6 text-center lg:text-left">
          <h2 className="text-[#C6A75E] font-bold tracking-[0.25em] text-xs uppercase">
            À PROPOS
          </h2>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-[#1A1A1A]">
            Préserver et célébrer le{" "}
            <span className="text-[#8B1E2D]">patrimoine</span> vivant
          </h1>

          <div className="flex flex-col gap-4 text-base md:text-lg text-gray-600 leading-relaxed">
            <p>
              L’Association{" "}
              <span className="font-bold text-[#8B1E2D]">AAPAC</span> œuvre
              depuis plus de deux décennies à la préservation et la promotion
              des arts populaires du Sahara.
            </p>

            <p>
              Chaque édition réunit des artistes, des chercheurs et des
              passionnés du monde entier autour de spectacles et de conférences.
            </p>
          </div>

          <div className="mt-4 flex justify-center lg:justify-start">
            <button className="bg-black text-white rounded-full px-8 py-3 md:px-10 md:py-4 font-medium hover:bg-[#8B1E2D] transition-all duration-300 shadow-lg">
              EN SAVOIR PLUS
            </button>
          </div>
        </div>
      </div>
      <section className="bg-[#F9F5F0] py-16 md:py-20 px-4 sm:px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-[#C6A75E] font-bold tracking-[0.3em] text-xs uppercase mb-3">
              ÉVÉNEMENT PHARE
            </h2>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-[#1A1A1A]">
              Prochaine édition
            </h1>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden shadow-sm flex flex-col lg:flex-row items-stretch">
            <div className="w-full lg:w-1/2 p-8 sm:p-10 md:p-14 flex flex-col justify-center gap-6">

              <h3 className="text-[#C6A75E] font-bold tracking-widest text-xs uppercase">
                7ÈME ÉDITION
              </h3>

              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1A1A1A] leading-tight">
                  FILAP 2026 : Rythmes <br className="hidden sm:block"/> du Sahara
                </h2>

                <div className="w-16 h-[2px] bg-[#C6A75E]"></div>
              </div>

              <p className="text-gray-500 text-base md:text-lg leading-relaxed max-w-md">
                Une célébration immersive des traditions musicales et
                chorégraphiques du Sahara. Artistes de plus de 20 pays, ateliers
                de maîtres, spectacles nocturnes sous les étoiles.
              </p>

              <div className="mt-4">
                <button className="border border-gray-300 text-gray-800 rounded-xl px-6 py-3 md:px-8 md:py-4 font-semibold text-sm hover:bg-gray-50 transition-all uppercase tracking-widest">
                  Découvrir le programme
                </button>
              </div>
            </div>
            <div className="w-full lg:w-1/2 relative min-h-[250px] sm:min-h-[350px] md:min-h-[450px]">
              <img
                src={bgImage2}
                alt="Artiste Sahara"
                className="absolute inset-0 w-full h-full object-cover"
              />

              <div className="absolute top-4 left-4 md:top-8 md:left-8 bg-[#8B1E2D] text-white px-4 py-2 md:px-6 md:py-2 rounded-lg text-xs md:text-sm font-medium tracking-widest shadow-lg">
                15 — 20 OCT 2026
              </div>
            </div>

          </div>
        </div>
      </section>
    </section>
  );
};

export default Propos;