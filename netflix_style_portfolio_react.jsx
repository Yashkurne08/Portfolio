import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Tejas Foods & Products Website",
    description:
      "Developed a responsive business website to enhance digital presence and showcase products.",
    tech: "HTML, CSS, JavaScript",
  },
  {
    title: "Threat Detection System (ML)",
    description:
      "Built a web-based system to detect malicious network packets using ML ensemble model with Flask backend.",
    tech: "Python, Flask, Machine Learning",
  },
  {
    title: "Image Classification (KNN)",
    description:
      "Implemented KNN-based image classification model with performance evaluation metrics.",
    tech: "Python, Scikit-learn",
  },
  {
    title: "Gram Panchayat Website",
    description:
      "Developed a responsive government services website with scheme browsing features.",
    tech: "HTML, CSS, Bootstrap, PHP",
  },
];

const Row = ({ title }) => (
  <div className="mb-10">
    <h2 className="text-2xl font-semibold mb-4">{title}</h2>
    <div className="flex space-x-4 overflow-x-auto">
      {projects.map((p, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.12 }}
          className="min-w-[260px] bg-gray-900 rounded-2xl p-5 cursor-pointer transition-all duration-300"
        >
          <h3 className="text-lg font-bold">{p.title}</h3>
          <p className="text-sm mt-2 text-gray-300">{p.description}</p>
          <p className="text-xs mt-3 text-gray-500">{p.tech}</p>
        </motion.div>
      ))}
    </div>
  </div>
);

export default function Portfolio() {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero Section */}
      <div className="h-[60vh] flex flex-col justify-center px-10 bg-gradient-to-r from-black via-gray-900 to-black">
        <h1 className="text-5xl font-bold">Yash Kurane</h1>
        <p className="text-lg mt-4 text-gray-300">
          Software Developer | API Testing | Automation | ML Enthusiast
        </p>
        <p className="mt-2 text-gray-400">
          Currently working at NonStop IO Technologies
        </p>
        <div className="mt-4 flex space-x-4">
          <a
            href="https://www.linkedin.com/in/yash-kurane-947906253"
            target="_blank"
            className="bg-red-600 px-5 py-2 rounded-lg hover:bg-red-700"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Yashkurne08"
            target="_blank"
            className="bg-gray-700 px-5 py-2 rounded-lg hover:bg-gray-600"
          >
            GitHub
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        <Row title="🚀 Featured Projects" />
        <Row title="💻 Web Development" />
        <Row title="🤖 Machine Learning" />

        {/* About Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-3">About Me</h2>
          <p className="text-gray-400 max-w-3xl">
            I am a Computer Science Engineering student at Kolhapur Institute of Technology with strong
            interest in API testing, backend development, and automation. I have hands-on experience in
            building web applications and machine learning systems. I enjoy solving problems and building
            efficient, scalable solutions.
          </p>
        </div>

        {/* Skills */}
        <div className="mt-10">
          <h2 className="text-2xl font-semibold mb-3">Skills</h2>
          <p className="text-gray-400">
            C, C++, Java, JavaScript, Python | React.js, HTML, CSS, Bootstrap, PHP | MySQL, DBMS |
            Git, GitHub, Docker
          </p>
        </div>

        {/* Footer */}
        <div className="mt-16 text-gray-500 text-sm">
          © 2026 Yash Kurane | Built with Netflix-style UI
        </div>
      </div>
    </div>
  );
}
