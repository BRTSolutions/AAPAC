import bgImage from "../assets/Filap_img/img.png";

const Cover = () => {
  return (
    <div
      style={{ backgroundImage: `url(${bgImage})` }}
      className="h-screen w-full bg-cover bg-center bg-no-repeat overflow-hidden animate-[zoom_20s_linear_infinite]"
      id="accueil"
    >
      <div className="flex flex-col justify-center h-full bg-black/40 text-white px-6 md:px-20 gap-8">

        <div className="flex items-center gap-4 animate-fadeUp">
          <div className="w-16 h-[2px] bg-white animate-expand"></div>
          <span className="text-lg tracking-widest font-light">14E ÉDITION</span>
        </div>
        <h1 className="text-5xl md:text-7xl max-w-4xl font-bold leading-tight uppercase animate-fadeUp delay-200">
          Festival International <br /> des Arts Populaires
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-lg md:text-xl animate-fadeUp delay-300">
          <span className="text-white/70 italic">Laâyoune, Sahara Marocain</span>
          <span className="hidden md:block">|</span>
          <span className="font-medium">12 - 15 Novembre 2026</span>
        </div>
        <div className="flex flex-wrap gap-6 mt-4 animate-fadeUp delay-500">
          <button className="bg-[#8B1E2D] hover:bg-[#6b1722] hover:scale-105 transition-all rounded-full px-8 py-4 font-semibold text-sm shadow-lg">
            <a href="#programme">DÉCOUVRIR LE PROGRAMME</a>
          </button>

          <button className="border-2 border-white hover:bg-white hover:text-black hover:scale-105 transition-all rounded-full px-8 py-4 font-semibold text-sm">
            EN SAVOIR PLUS
          </button>
        </div>

      </div>
    </div>
  );
};

export default Cover;