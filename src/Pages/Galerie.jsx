import React from "react";
import img1 from "../assets/Filap_img/ImageWithFallback-6.png";
import img2 from "../assets/Filap_img/ImageWithFallback-10.png";
import img3 from "../assets/Filap_img/ImageWithFallback-4.png";
import img4 from "../assets/Filap_img/ImageWithFallback.png";
import img5 from "../assets/Filap_img/ImageWithFallback-8.png";
import img6 from "../assets/Filap_img/ImageWithFallback-5.png";

const Galerie = () => {
  const images = [img1, img2, img3, img4, img5, img6];

  return (
    <section id="galerie" className="py-20 px-6 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#C6A75E] font-bold tracking-[0.3em] text-xs uppercase">
            Galerie
          </p>

          <h1 className="text-3xl md:text-5xl font-bold text-[#1A1A1A] mt-3">
            Moments du festival
          </h1>

          <div className="w-20 h-1 bg-[#8B1E2D] mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <div key={index} className="overflow-hidden rounded-2xl group">
              <img
                src={img}
                className="w-full h-[300px] object-cover group-hover:scale-110 transition-transform duration-500"
                alt="festival"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Galerie;
