import React, { useState, useEffect } from 'react';
import {
  Menu, X, Code, Briefcase, Zap, Mail, Smartphone, MapPin, Linkedin, ArrowUp
} from 'lucide-react';
import { motion } from 'framer-motion';

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1 } },
};

const scaleIn = {
  hidden: { scale: 0.95, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

// Portfolio Data
const portfolioData = {
  name: "Akhil Katiyar",
  title: "Front-End Developer",
  summary:
    "I am a Front-end Developer with over 2+ years of experience specializing in creating efficient and responsive applications using React.js. My skills include component-based architecture, RESTful API integrations, and agile methodologies. I am driven by a passion for user-centered design and the development of scalable front-end systems.",
  contact: {
    email: "imakhilkatiyar@gmail.com",
    phone: "+91 7477057930",
    linkedin: "https://www.linkedin.com/in/akhil-katiyar/",
    location: "Bhopal, Madhya Pradesh",
  },
  skills: [
    { name: "ReactJs" },
    { name: "NextJs" },
    { name: "JavaScript ES6" },
    { name: "HTML / CSS3" },
    { name: "Material UI" },
    { name: "Bootstrap" },
    { name: "Node.js / Express.js" },
    { name: "MongoDB / SQL" },
    { name: "Flutter" },
    { name: "Git" },
  ],
  experience: [
    {
      role: "Frontend Developer (Flutter)",
      company: "Mohjay Infotech Private Limited",
      duration: "Current",
      location: "Hyderabad",
      description:
        "Developed and maintained a cross-platform mobile application using Flutter. Integrated robust notification system backend logic and utilized RESTful APIs for dynamic data fetching, ensuring seamless data flow and enhanced user engagement.",
    },
    {
      role: "Jr. Frontend Developer",
      company: "Walrus Solutions Private Limited",
      duration: "Aug 2023 - Jul 2025",
      location: "Indore",
      description:
        "Developed and maintained web components using React.js and Material-UI. Implemented responsive design for cross-device compatibility and collaborated on RESTful API integrations.",
    },
    {
      role: "ReactJS Developer (Intern)",
      company: "Micro Technologies",
      duration: "May 2023 - Aug 2023",
      location: "Bhopal",
      description:
        "Developed reusable UI components in React.js, improving codebase reusability and reducing page load times through performance optimizations and code splitting.",
    },
  ],
  projects: [
    {
      title: "Simplifying Calculation",
      description:
        "An online platform offering financial applications and content for small businesses, integrated with Google Analytics and React-Charts for visualization.",
      liveUrl: "https://www.simplifyingcalculation.com/articles",
    },
    {
      title: "Pariksha Do",
      description:
        "Converted Figma design into a responsive static page, later made dynamic with API integration and interactive navigation.",
      liveUrl: "https://parikshado.com/",
    },
    {
      title: "Mi-Skills (Ongoing)",
      description:
        "Built a multi-role dashboard (Admin, Instructor, Student) with dynamic notification system and reusable widgets.",
      liveUrl: null,
    },
  ],
};

// Navbar Items
const navItems = [
  { name: 'About', href: '#about', icon: Zap },
  { name: 'Skills', href: '#skills', icon: Code },
  { name: 'Experience', href: '#experience', icon: Briefcase },
  { name: 'Projects', href: '#projects', icon: Zap },
  { name: 'Contact', href: '#contact', icon: Mail },
];

// Active Section Hook
const useActiveSection = (sectionIds) => {
  const [activeId, setActiveId] = useState(sectionIds[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-30% 0px -70% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.unobserve(el);
    });
  }, [sectionIds]);

  return activeId;
};

// Header (Navbar)
const Header = ({ activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-[#0a192f]/80 border-b border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.2)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="#about" className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            Akhil<span className="text-cyan-400">.</span>
          </a>

          <nav className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`flex items-center text-sm font-semibold transition-all p-2 rounded-lg ${
                  activeSection === item.href
                    ? 'text-cyan-400 bg-gray-800 shadow-lg'
                    : 'text-gray-300 hover:text-cyan-400 hover:bg-gray-800'
                }`}
              >
                <item.icon className="w-4 h-4 mr-2" />
                {item.name}
              </a>
            ))}
          </nav>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-400 hover:text-white p-2 rounded-md transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </motion.header>
  );
};

// Generic Section Wrapper
const Section = ({ id, icon: Icon, title, children }) => (
  <motion.section
    id={id}
    className="min-h-screen pt-32 pb-16 px-4 sm:px-6 lg:px-8"
    variants={staggerContainer}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
  >
    <motion.div className="max-w-7xl mx-auto">
      <motion.h2 variants={fadeInUp} className="text-4xl font-extrabold text-white mb-12 flex items-center font-poppins">
        <Icon className="w-8 h-8 text-cyan-400 mr-3" />
        {title}
        <span className="ml-4 h-px flex-grow bg-gray-700/50"></span>
      </motion.h2>
      {children}
    </motion.div>
  </motion.section>
);

// Hero Section
const HeroSection = () => (
  <motion.div
    id="about"
    className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0a192f] via-[#0f2247] to-[#091428] pt-16"
    initial="hidden"
    animate="visible"
    variants={fadeIn}
  >
    <motion.div variants={staggerContainer} className="max-w-4xl mx-auto text-center p-8">
      <motion.p variants={fadeInUp} className="text-xl font-medium text-cyan-400 mb-4">Hello, I'm</motion.p>
      <motion.h1
        variants={scaleIn}
        className="font-poppins text-6xl sm:text-7xl lg:text-8xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent tracking-tight"
      >Akhil Katiyar
      </motion.h1>
      <motion.h2
        variants={fadeInUp}
        className="font-fira text-3xl sm:text-4xl text-gray-200 mb-6"
      >
        <span className="text-blue-400 font-semibold">{portfolioData.title}</span>
      </motion.h2>
      <motion.p
        variants={fadeInUp}
        className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed font-poppins"
      >
        {portfolioData.summary}
      </motion.p>
      <motion.div variants={fadeInUp} className="flex justify-center space-x-4 mt-8">
        <a href="#contact" className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-cyan-500 hover:to-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition transform hover:scale-105">
          Get In Touch
        </a>
        <a href={portfolioData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="bg-gray-800 hover:bg-gray-700 text-gray-200 font-bold py-3 px-8 rounded-full shadow-lg transition transform hover:scale-105 flex items-center">
          <Linkedin className="w-5 h-5 mr-2" /> LinkedIn
        </a>
      </motion.div>
    </motion.div>
  </motion.div>
);

// Skills Section
const SkillsSection = () => (
  <Section id="skills" title="Technical Skills" icon={Code}>
    <motion.p variants={fadeInUp} className="text-lg text-gray-400 mb-12 font-poppins">
      A comprehensive list of my core competencies, focusing on modern front-end and cross-platform development.
    </motion.p>
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
      {portfolioData.skills.map((skill, index) => (
        <motion.div
          key={index}
          variants={fadeInUp}
          whileHover={{ scale: 1.1, rotate: 1 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-cyan-400 transition-all shadow-xl hover:shadow-cyan-500/30 text-center"
        >
          <p className="text-white text-lg font-semibold">{skill.name}</p>
        </motion.div>
      ))}
    </div>
  </Section>
);

const ExperienceSection = () => (
  <Section id="experience" title="Work Experience" icon={Briefcase}>
    <motion.p variants={fadeInUp} className="text-lg text-gray-400 mb-12 font-poppins">
      My professional journey in front-end development.
    </motion.p>
    <div className="relative border-l border-gray-700 space-y-12 ml-4 md:ml-0">
      {portfolioData.experience.map((job, i) => (
        <motion.div key={i} variants={fadeInUp} className="relative pl-8 md:pl-12">
          <div className="absolute w-4 h-4 bg-cyan-500 rounded-full mt-1.5 -left-2.5 border-4 border-gray-900 shadow-xl"></div>
          <div className="bg-gray-800 p-6 rounded-xl shadow-2xl border border-gray-700 hover:border-cyan-400 transition-all">
            <div className="flex flex-col md:flex-row justify-between mb-2">
              <h3 className="text-xl font-bold text-white font-poppins">{job.role}</h3>
              <span className="text-sm font-medium text-cyan-400 mt-1 md:mt-0 px-3 py-1 bg-cyan-500/10 rounded-full">{job.duration}</span>
            </div>
            <p className="text-lg text-gray-300 mb-2">{job.company}</p>
            <p className="text-sm text-gray-500 mb-4 flex items-center"><MapPin className="w-4 h-4 mr-1" /> {job.location}</p>
            <p className="text-gray-400">{job.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </Section>
);

const ProjectsSection = () => (
  <Section id="projects" title="Featured Projects" icon={Zap}>
    <motion.p variants={fadeInUp} className="text-lg text-gray-400 mb-12 font-poppins">
      A selection of impactful applications I’ve developed.
    </motion.p>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {portfolioData.projects.map((p, i) => (
        <motion.div
          key={i}
          variants={fadeInUp}
          whileHover={{ scale: 1.03, y: -6 }}
          whileTap={{ scale: 0.97 }}
          className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-cyan-400 transition-all shadow-lg hover:shadow-cyan-500/20"
        >
          <div className="p-6 flex-grow">
            <h3 className="text-2xl font-bold text-white mb-3 flex items-center"><Code className="w-5 h-5 text-blue-400 mr-2" /> {p.title}</h3>
            <p className="text-gray-400 mb-4">{p.description}</p>
          </div>
          <div className="p-6 border-t border-gray-700">
            {p.liveUrl ? (
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-blue-400 hover:text-blue-300 font-medium transition-colors">
                View Live Project →
              </a>
            ) : (
              <span className="text-gray-500 italic">Ongoing Project</span>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  </Section>
);

const ContactSection = () => (
  <Section id="contact" title="Get In Touch" icon={Mail}>
    <motion.div variants={staggerContainer} className="max-w-xl mx-auto text-center">
      <motion.p variants={fadeInUp} className="text-xl text-gray-300 mb-8 font-poppins">
        I’m open to new opportunities — let’s connect!
      </motion.p>
      <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
        <div className="bg-gray-800 p-6 rounded-xl shadow-xl border border-gray-700 hover:border-cyan-400 transition-all">
          <Mail className="w-6 h-6 text-cyan-400 mb-2 mx-auto" />
          <p className="text-sm font-semibold text-gray-300">Email Address</p>
          <a href={`mailto:${portfolioData.contact.email}`} className="text-blue-400 hover:text-blue-300 break-all">{portfolioData.contact.email}</a>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl shadow-xl border border-gray-700 hover:border-cyan-400 transition-all">
          <Smartphone className="w-6 h-6 text-cyan-400 mb-2 mx-auto" />
          <p className="text-sm font-semibold text-gray-300">Phone</p>
          <a href={`tel:${portfolioData.contact.phone}`} className="text-blue-400 hover:text-blue-300">{portfolioData.contact.phone}</a>
        </div>
      </motion.div>
      <motion.div variants={fadeInUp} className="flex justify-center space-x-6">
        <a href={portfolioData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors">
          <Linkedin className="w-8 h-8" />
        </a>
      </motion.div>
    </motion.div>
  </Section>
);

// Footer
const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-500 text-sm font-poppins">
          &copy; {new Date().getFullYear()} {portfolioData.name}. All rights reserved.
        </p>
      </div>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-cyan-600 p-3 rounded-full shadow-lg text-white hover:bg-cyan-500 transition-colors z-40"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
};

// App Wrapper
const App = () => {
  const sectionIds = ['about', 'skills', 'experience', 'projects', 'contact'];
  const activeSection = useActiveSection(sectionIds);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;800&family=Fira+Code:wght@400;600&display=swap');
        body { font-family: 'Poppins', sans-serif; }
      `}</style>

      <Header activeSection={activeSection} />
      <main>
        <HeroSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
