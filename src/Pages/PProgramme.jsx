import React from "react";
import star from "../assets/Filap_icon/Icon-1.svg";
import music from "../assets/Filap_icon/Icon-2.svg";
import movie from "../assets/Filap_icon/Icon-3.svg";
import pinter from "../assets/Filap_icon/Icon-4.svg";
import singer from "../assets/Filap_icon/Icon.svg";

const Programme = () => {
  const schedule = [
    {
      day: "Jour 1",
      date: "29 Octobre",
      events: [
        {
          time: "18:00",
          title: "Cérémonie d'ouverture",
          desc: "Spectacle inaugural avec les troupes de Guedra",
          icon: star,
        },
        {
          time: "20:30",
          title: "Concert de bienvenue",
          desc: "Performance de musique hassanie traditionnelle",
          icon: music,
        },
      ],
    },
    {
      day: "Jour 2",
      date: "30 Octobre",
      events: [
        {
          time: "10:00",
          title: "Atelier de danse Ahouach",
          desc: "Initiation aux danses collectives amazighes",
          icon: pinter,
        },
        {
          time: "16:00",
          title: "Conférence : L'art oral saharien",
          desc: "Table ronde avec des chercheurs internationaux",
          icon: singer,
        },
        {
          time: "21:00",
          title: "Soirée sous les étoiles",
          desc: "Spectacle de poésie et musique live en plein air",
          icon: music,
        },
      ],
    },
    {
      day: "Jour 3",
      date: "31 Octobre",
      events: [
        {
          time: "09:30",
          title: "Marché des artisans",
          desc: "Exposition et vente d'artisanat saharien",
          icon: pinter,
        },
        {
          time: "15:00",
          title: "Projection documentaire",
          desc: "Films sur le patrimoine immatériel du Sahara",
          icon: movie,
        },
      ],
    },
    {
      day: "Jour 4",
      date: "1 Novembre",
      events: [
        {
          time: "11:00",
          title: "Atelier de calligraphie",
          desc: "Session avec des maîtres calligraphes",
          icon: pinter,
        },
        {
          time: "20:00",
          title: "Grand spectacle de clôture",
          desc: "Fusion de traditions sahariennes et artistes internationaux",
          icon: star,
        },
      ],
    },
  ];

  return (
    <section id="programme" className="py-20 bg-[#F9F5F0] px-6 md:px-16">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-[#C6A75E] font-bold tracking-[0.3em] text-xs uppercase mb-3">
            PROGRAMME
          </h2>

          <h1 className="text-3xl md:text-5xl font-serif font-medium text-[#1A1A1A]">
            Programme officiel du festival
          </h1>
        </div>

        <div className="relative border-l-2 border-[#8B1E2D]/20 ml-3 md:ml-10 space-y-12">

          {schedule.map((item, idx) => (
            <div key={idx} className="relative pl-8 md:pl-10">

              <div className="absolute -left-[9px] top-1 w-4 h-4 md:w-5 md:h-5 bg-[#8B1E2D] rounded-full border-4 border-[#F9F5F0]"></div>

              <div className="mb-6">
                <span className="text-lg md:text-xl font-bold text-[#1A1A1A]">
                  {item.day}
                </span>

                <span className="text-gray-400 text-sm ml-3">
                  — {item.date}
                </span>
              </div>

              <div className="grid gap-4">

                {item.events.map((event, eIdx) => (
                  <div
                    key={eIdx}
                    className="bg-white p-4 md:p-6 rounded-2xl shadow-sm flex items-start gap-4 md:gap-6 border border-gray-50 hover:shadow-md transition"
                  >

                    <div className="w-10 h-10 md:w-12 md:h-12 bg-[#F9F5F0] rounded-xl flex items-center justify-center shrink-0">
                      <img
                        src={event.icon}
                        alt=""
                        className="w-5 h-5 md:w-6 md:h-6 opacity-80"
                      />
                    </div>

                    <div className="flex flex-col">

                      <div className="flex flex-wrap items-center gap-2 md:gap-3">
                        <span className="text-[#8B1E2D] font-bold text-sm">
                          {event.time}
                        </span>

                        <h4 className="font-bold text-[#1A1A1A] leading-tight text-sm md:text-base">
                          {event.title}
                        </h4>
                      </div>

                      <p className="text-gray-400 text-sm mt-1 leading-relaxed">
                        {event.desc}
                      </p>

                    </div>

                  </div>
                ))}

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Programme;