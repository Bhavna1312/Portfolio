import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import realestate from "../assets/projects/realestate.jpg";
import componentsImg from "../assets/projects/components.jpg";
import ecommerce from "../assets/projects/ecommerce.jpg";
import taskapp from "../assets/projects/taskapp.jpg";

const projects = [
  {
    title: "Real Estate Marketplace",
    description: "A full-stack platform for buying and selling properties.",
    image: realestate,
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "UI Component Library",
    description: "A reusable set of UI components for modern web apps.",
    image: componentsImg,
    tags: ["React", "Styled-Components"],
  },
  {
    title: "E-commerce Store",
    description: "An online store with cart and payment integration.",
    image: ecommerce,
    tags: ["React", "Redux", "Firebase"],
  },
  {
    title: "Task Management App",
    description: "A simple app to organize and track daily tasks.",
    image: taskapp,
    tags: ["React", "Local Storage"],
  },
];

const ProjectCard = ({ project }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="group relative"
    >
      {/* Glow animation layer */}
      <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 blur opacity-0 group-hover:opacity-40 transition duration-500"></div>

      {/* Card container */}
      <div className="relative bg-[#111827] p-5 rounded-xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300">
        <img
          src={project.image}
          alt="project image"
          className="w-full h-48 object-cover rounded-lg mb-4 group-hover:scale-105 transition-transform duration-500"
        />

        <h3 className="text-2xl font-bold text-white mb-2">
          {project.title}
        </h3>

        <p className="text-gray-400 mb-4">{project.description}</p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="bg-gray-800 text-cyan px-2 py-1 rounded-md text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => (
  <section id="projects" className="py-16 px-4 bg-dark-bg">
    <h2 className="text-4xl font-bold text-center text-white mb-12">
      My Projects
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((project, index) => (
        <ProjectCard key={index} project={project} />
      ))}
    </div>
  </section>
);

export default Projects;
