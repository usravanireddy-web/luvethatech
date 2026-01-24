import React, { useState } from "react";

import vagtha from "../assets/vagtha1.webp";
import sumana from "../assets/sumana1.webp";
import dentist from "../assets/dentist1.webp";
import flowershopImg from "../assets/flowershop1.webp";
import saloonImg from "../assets/saloon1.webp";

import ptrImg from "../assets/ptr1.webp";
import sonaImg from "../assets/sona1.webp";
import goldenratioImg from "../assets/goldenratio1.webp";

type Project = {
  name: string;
  category: string;
  image: string;
  url: string;
};

const projects: Project[] = [
  {
    name: "Vagtha Women Fashion",
    category: "Ecommerce Development",
    image: vagtha,
    url: "https://www.vagtha.com/",
  },
  {
    name: "Sumanaa Fashion",
    category: "Ecommerce Development",
    image: sumana,
    url: "http://sumanaaclothing.com/",
  },
  {
    name: "PTR Infracons",
    category: "HTML Web Design",
    image: ptrImg,
    url: "https://ptrinfracons.com/",
  },
  {
    name: "Sona Interiors",
    category: "HTML Web Design",
    image: sonaImg,
    url: "https://www.sonainteriors.co.in/",
  },
  {
    name: "Golden Ratio Interiors",
    category: "HTML Web Design",
    image: goldenratioImg,
    url: "https://goldenratioprofile.com/",
  },
  {
    name: "Dental Clinic Website",
    category: "HTML Web Design",
    image: dentist,
    url: "https://dental.wasmer.app/",
  },
  {
    name: "Flower Bouquet Website",
    category: "Ecommerce Development",
    image: flowershopImg,
    url: "https://flower.wasmer.app/",
  },
  {
    name: "Saloon Website",
    category: "WordPress Development",
    image: saloonImg,
    url: "https://beautysaloon.wasmer.app/",
  },
];

const allCategories = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
];

const OurWork: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="our-work"
      className="
        relative w-full pt-24 pb-12 px-4 sm:px-6 lg:px-8 scroll-mt-24
        bg-gradient-to-b from-[#f5f5f7] via-[#ececf0] to-[#f3f3f4]
        bg-fixed
      "
    >
      {/* Soft vignette lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-black/10 opacity-20" />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
            Our Work
          </h2>
          <p className="text-s sm:text-l text-slate-600">
            A curated selection of live websites and ecommerce experiences
            crafted for fashion brands, interiors, clinics and local businesses.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap gap-2 justify-center">
          {allCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={[
                  "px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-medium border transition-all duration-200",
                  isActive
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white/70 backdrop-blur text-slate-700 border-slate-200 hover:border-slate-300",
                  "hover:-translate-y-[1px] hover:shadow-sm",
                ].join(" ")}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <a
              key={project.url}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full"
            >
              <article
                className="
                  relative flex h-full flex-col overflow-hidden rounded-xl
                  border border-slate-200/70 bg-white/90 backdrop-blur-sm
                  shadow-sm transition-all duration-300
                  hover:-translate-y-2 hover:shadow-[0_14px_40px_rgba(20,20,20,0.18)]
                  hover:border-slate-300 hover:bg-white
                "
              >
                {/* Image – full width, no cropping, sits exactly at card top */}
                <div className="relative w-full bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.name}
                    loading="lazy"
                    decoding="async"
                    className="
                      block w-full h-auto
                    "
                  />

                  {/* Category Badge */}
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center rounded-full bg-white/95 backdrop-blur px-3 py-1 text-[10px] font-medium tracking-wide text-slate-700 shadow-sm">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900 mb-2 group-hover:text-black duration-200">
                    {project.name}
                  </h3>

                  <p className="text-[11px] sm:text-xs text-slate-500 mb-4 flex-1">
                    Clean, responsive and conversion-focused design tailored to
                    the brand&apos;s audience.
                  </p>

                  {/* Footer */}
                  <div className="mt-auto pt-2 flex items-center justify-between border-t border-slate-200">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-slate-400 uppercase">
                        Live Project
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {project.category}
                      </span>
                    </div>

                    {/* CTA */}
                    <span
                      className="
                        inline-flex items-center gap-1.5 rounded-full px-4 py-1.5
                        text-[11px] sm:text-xs font-semibold text-white
                        bg-slate-900 shadow-sm transition-all duration-200
                        group-hover:bg-black group-hover:translate-x-[1px]
                      "
                    >
                      Visit Website
                      <span className="text-[12px]">↗</span>
                    </span>
                  </div>
                </div>
              </article>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurWork;
