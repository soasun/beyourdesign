import React, { useEffect, useRef } from 'react';
import '../portfolio.css';

import heroImg from '../assets/hero-placeholder.jpg';
import project1 from '../assets/project1.jpg';
import project2 from '../assets/project2.jpg';
import project3 from '../assets/project3.jpg';
import avatar from '../assets/avatar-placeholder.jpg';

type NullableHTMLElement = HTMLElement | null;

export default function Portfolio(): JSX.Element {
  const sectionsRef = useRef<NullableHTMLElement[]>([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in-view');
        });
      },
      { threshold: 0.15 }
    );

    sectionsRef.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen text-gray-900 bg-paper bg-cover bg-center font-sans">
      <header className="fixed w-full z-30 backdrop-blur-md bg-white/60 dark:bg-black/30">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-lg font-semibold">Tu Nombre</div>
          <nav className="space-x-4 text-sm">
            <button onClick={() => scrollTo('hero')} className="hover:underline">Inicio</button>
            <button onClick={() => scrollTo('projects')} className="hover:underline">Proyectos</button>
            <button onClick={() => scrollTo('about')} className="hover:underline">Sobre mí</button>
            <button onClick={() => scrollTo('contact')} className="hover:underline">Contacto</button>
          </nav>
        </div>
      </header>

      <section id="hero" className="pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">Tu Nombre</h1>
            <p className="mt-4 text-lg md:text-xl max-w-xl">Diseñador creativo — Dirección de arte, branding y proyectos editoriales con enfoque editorial.</p>
            <div className="mt-6 flex gap-3">
              <a className="px-5 py-2 border rounded-sm text-sm" href="#projects">Ver proyectos</a>
              <a className="px-5 py-2 rounded-sm text-sm bg-black text-white" href="#contact">Contactarme</a>
            </div>
          </div>

          <div className="relative">
            <img src={heroImg} alt="Hero" className="w-full rounded-md shadow-lg object-cover h-80 md:h-96" />
            <div className="absolute -bottom-6 left-6 bg-white p-3 rounded-md shadow-md text-sm">Editorial / Book Style</div>
          </div>
        </div>
      </section>

      <main id="projects" className="pb-12">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8">Proyectos destacados</h2>

          <section ref={(el) => (sectionsRef.current[0] = el)} className="project-section mb-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="order-1 md:order-1">
              <img src={project1} alt="Project 1" className="w-full rounded-md object-cover h-96" />
            </div>
            <div className="order-2 md:order-2">
              <h3 className="text-2xl font-semibold">Proyecto A</h3>
              <p className="mt-3">Breve descripción del proyecto: objetivo, rol y resultados. Herramientas: Photoshop, InDesign, Figma.</p>
              <p className="mt-4 text-sm text-gray-600">Año — Cliente ficticio</p>
            </div>
          </section>

          <section ref={(el) => (sectionsRef.current[1] = el)} className="project-section mb-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center align-middle">
            <div className="order-2 md:order-1">
              <h3 className="text-2xl font-semibold">Proyecto B</h3>
              <p className="mt-3">Descripción alternativa para variar la composición y que no sea una copia directa de la referencia.</p>
              <p className="mt-4 text-sm text-gray-600">Año — Cliente ficticio</p>
            </div>
            <div className="order-1 md:order-2">
              <img src={project2} alt="Project 2" className="w-full rounded-md object-cover h-96" />
            </div>
          </section>

          <section ref={(el) => (sectionsRef.current[2] = el)} className="project-section mb-16">
            <div className="rounded-md overflow-hidden">
              <img src={project3} alt="Project 3" className="w-full object-cover h-96 rounded-md" />
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-semibold">Proyecto C — Editorial</h3>
              <p className="mt-2">Texto explicativo que combine proceso creativo y resultados.</p>
            </div>
          </section>
        </div>
      </main>

      <section id="about" ref={(el) => (sectionsRef.current[3] = el)} className="pb-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row gap-8 items-center">
          <img src={avatar} alt="Tu foto" className="w-40 h-40 rounded-full object-cover shadow-md" />
          <div>
            <h3 className="text-2xl font-semibold">Sobre mí</h3>
            <p className="mt-3 max-w-2xl">Soy diseñador con enfoque editorial y dirección de arte. Me interesa el trabajo con tipografías y el contraste entre imagen y texto como narrativa principal.</p>
            <ul className="mt-4 text-sm text-gray-600">
              <li>• Dirección de arte</li>
              <li>• Diseño editorial</li>
              <li>• Branding</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" ref={(el) => (sectionsRef.current[4] = el)} className="py-12 bg-white/60">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-2xl font-semibold mb-4">Contacto</h3>
          <p className="text-sm mb-6">Escríbeme para colaboraciones o briefs —</p>
          <div className="flex flex-col md:flex-row gap-4">
            <a href="mailto:tucorreo@ejemplo.com" className="px-6 py-3 border rounded">tucorreo@ejemplo.com</a>
            <div className="flex gap-3 items-center">
              <a href="#" className="text-sm">Instagram</a>
              <a href="#" className="text-sm">LinkedIn</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-6 text-center text-sm text-gray-600">© {new Date().getFullYear()} Tu Nombre — Portfolio</footer>
    </div>
  );
}
