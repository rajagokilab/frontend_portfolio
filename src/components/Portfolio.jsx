import React from "react";
import { motion, useViewportScroll, useTransform } from "framer-motion";
import "./Portfolio.css";

const projects = [
  { name: "Footwear Project", frontend: "https://footwear-frontend-bay.vercel.app/", image: "/footwear.jpeg" },
  { name: "Bike Project", frontend: "https://bikefrontend-nu.vercel.app/", image: "/bike.jpeg" },
  { name: "Web Stationery", frontend: "https://web-stationery.onrender.com", image: "/stationery.jpg" },
];

// Framer Motion variants
const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.3 } } };
const cardVariants = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } } };

const Portfolio = () => {
  const { scrollY } = useViewportScroll();
  // subtle parallax effect
  const y1 = useTransform(scrollY, [0, 1000], [0, -20]); // move up 20px over scroll
  const y2 = useTransform(scrollY, [0, 1000], [0, -15]);
  const y3 = useTransform(scrollY, [0, 1000], [0, -25]);

  const yValues = [y1, y2, y3];

  return (
    <section className="portfolio py-5">
      <div className="container">
        <h1 className="text-center mb-5">My Portfolio</h1>
      <motion.div
  className="row justify-content-center"
  variants={containerVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
>
  {projects.map((project, index) => (
    <motion.div
      key={index}
      className="col-lg-4 col-md-6 col-sm-12 mb-4 d-flex justify-content-center"
      variants={cardVariants}
    >
      <div className="card h-100 d-flex flex-column text-center p-3 portfolio-card">
        <div className="image-wrapper">
          <img src={project.image} alt={project.name} className="card-img-top mb-3" />
          <div className="overlay-glow"></div>
        </div>
        <h3 className="mt-auto">{project.name}</h3>
        <a href={project.frontend} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-2">
          View Project
        </a>
      </div>
    </motion.div>
  ))}
</motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
