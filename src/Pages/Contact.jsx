import { Map, Phone } from "lucide-react";
import React from "react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Contact = () => {
  return (
    <section id="contact" className="bg-[#F9F5F0] py-20 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-[#C6A75E] font-bold tracking-[0.4em] text-xs uppercase mb-4">
            RESTONS EN CONTACT
          </h2>

          <h1 className="text-3xl md:text-5xl font-serif font-medium text-[#1A1A1A]">
            Contactez FILAP
          </h1>

          <p className="text-gray-500 mt-4 max-w-xl mx-auto text-sm md:text-base">
            Nous sommes à votre écoute pour toute question, partenariat ou
            demande d'information concernant le festival.
          </p>

          <div className="w-20 h-1 bg-[#8B1E2D] mx-auto mt-6 opacity-20"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 md:p-12 shadow-sm border border-gray-100">
            <div className="mb-10">
              <h1 className="text-2xl md:text-3xl font-serif font-medium text-[#1A1A1A] mb-2">
                Envoyez-nous un message
              </h1>

              <p className="text-gray-400 text-sm">
                Tous les champs sont requis. Nous répondons sous 48h.
              </p>
            </div>

            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    Nom Complet
                  </label>

                  <input
                    type="text"
                    placeholder="Votre nom"
                    className="border-b border-gray-200 py-2 outline-none focus:border-[#8B1E2D] transition-colors bg-transparent placeholder:text-gray-300"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    Adresse Email
                  </label>

                  <input
                    type="email"
                    placeholder="votre@email.com"
                    className="border-b border-gray-200 py-2 outline-none focus:border-[#8B1E2D] transition-colors bg-transparent placeholder:text-gray-300"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  Sujet
                </label>

                <input
                  type="text"
                  placeholder="Objet de votre message"
                  className="border-b border-gray-200 py-2 outline-none focus:border-[#8B1E2D] transition-colors bg-transparent placeholder:text-gray-300"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  Message
                </label>

                <textarea
                  rows="4"
                  placeholder="Écrivez votre message ici..."
                  className="border-b border-gray-200 py-2 outline-none focus:border-[#8B1E2D] transition-colors bg-transparent resize-none placeholder:text-gray-300"
                ></textarea>
              </div>

              <div className="pt-4">
                <button className="bg-[#B96A44] hover:bg-[#a05a38] text-white px-8 md:px-10 py-3 md:py-4 rounded-full text-xs font-bold tracking-widest flex items-center gap-3 transition-all shadow-lg shadow-[#B96A44]/20">
                  ENVOYER LE MESSAGE <span>→</span>
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="bg-white p-6 rounded-2xl border border-gray-50 flex items-center gap-5">
              <div className="w-12 h-12 bg-[#F9F5F0] rounded-xl flex items-center justify-center text-[#B96A44]">
                <MdEmail/>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-tighter text-gray-400">
                  Email Officiel
                </p>

                <p className="text-sm font-medium">contact@aapac.ma</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-50 flex items-center gap-5">
              <div className="w-12 h-12 bg-[#F9F5F0] rounded-xl flex items-center justify-center text-[#B96A44]">
                <Phone/>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-tighter text-gray-400">
                  Téléphone
                </p>

                <p className="text-sm font-medium">+212 661 047 945</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-50 flex items-center gap-5">
              <div className="w-12 h-12 bg-[#F9F5F0] rounded-xl flex items-center justify-center text-[#B96A44]">
                <Map/>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-tighter text-gray-400">
                  Adresse
                </p>

                <p className="text-sm font-medium">
                  Place Charle Nicol, Résidence Pasteur Bluid 7éme étage, N°3,
                  Casablanca - Maroc
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-50 mt-2">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">
                Suivez-nous
              </p>

              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 border border-gray-100 rounded-full flex items-center justify-center hover:bg-gray-50 text-[#B96A44] transition"
                >
                  <FaFacebookF />
                </a>

                <a
                  href="#"
                  className="w-10 h-10 border border-gray-100 rounded-full flex items-center justify-center hover:bg-gray-50 text-[#B96A44] transition"
                >
                  <FaInstagram />
                </a>

                <a
                  href="#"
                  className="w-10 h-10 border border-gray-100 rounded-full flex items-center justify-center hover:bg-gray-50 text-[#B96A44] transition"
                >
                  <FaYoutube />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
