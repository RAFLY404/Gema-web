import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { site } from "./data";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { FocusAreas } from "./components/FocusAreas";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import "./style.css";

function useFadeIns() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function App() {
  useFadeIns();
  useEffect(() => {
    document.title = site.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", site.meta.description);
  }, []);
  return (
    <>
      <Header profile={site.profile} content={site.header} />
      <main>
        <Hero profile={site.profile} content={site.hero} />
        <About profile={site.profile} content={site.about} />
        <FocusAreas content={site.focus} />
        <Experience content={site.experience} />
        <Projects profile={site.profile} content={site.projects} />
        <Skills content={site.skills} />
        <Education content={site.education} />
        <Contact profile={site.profile} content={site.contact} />
      </main>
      <Footer profile={site.profile} content={site.footer} />
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
