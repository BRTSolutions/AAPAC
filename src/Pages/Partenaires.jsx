import React from "react";
import img1 from "../assets/Filap_img/banque.png";
import img2 from "../assets/Filap_icon/ocp-seeklogo.svg";
import img3 from "../assets/Filap_img/WhatsApp_Image_2026-03-12_at_10.35.23__1_-removebg-preview.png";
import img4 from "../assets/Filap_img/WhatsApp_Image_2026-03-12_at_10.35.23-removebg-preview.png";
import img5 from "../assets/Filap_img/source/1754193626c705fcdb887dd29dd6d75b07d9d1c8.png";
import img6 from "../assets/Filap_img/snrt_logo.svg (1).png";
import img7 from "../assets/Filap_img/logo.png";

const Partenaires = () => {
  const logos = [img1, img2, img3, img4, img5, img6, img7];

  return (
    <section id="partenaires" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-[#C6A75E] font-bold tracking-[0.4em] text-xs uppercase mb-4">
            PARTENAIRES
          </h2>
          <h1 className="text-4xl md:text-5xl font-serif font-medium text-[#1A1A1A]">
            Ils nous font confiance
          </h1>
          <div className="w-20 h-[2px] bg-[#8B1E2D] mx-auto mt-6 opacity-20"></div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-12">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="w-40 md:w-48 h-24 flex items-center justify-center group"
            >
              <img
                src={logo}
                alt={`Partenaire ${index + 1}`}
                className="max-w-full max-h-full object-contain grayscale opacity-50 
                           group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110
                           transition-all duration-500 ease-out cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partenaires;
