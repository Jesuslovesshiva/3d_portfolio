import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';
import { useState } from 'react';

import { styles } from '../styles';
import { github } from '../assets';
import { SectionWrapper } from '../hoc';
import { fadeIn, textVariant, slideIn } from '../utils/motion';
import { useLanguage } from '../contexts/LanguageContext.jsx';
import { getTranslatedProjects } from '../constants/translations';
import { translations } from '../utils/translations';

const ProjectShowcase = ({ project, index, translations }) => {
  const t = translations;
  const [lightboxImage, setLightboxImage] = useState(null);
  const [lightboxProject, setLightboxProject] = useState(null);
  const [hoveredScreenshot, setHoveredScreenshot] = useState(null);
  
  const isEven = index % 2 === 0;
  
  return (
    <div className={`relative mb-32 ${isEven ? 'lg:pr-16' : 'lg:pl-16'}`}>
      {/* Background Decoration */}
      <div className={`absolute top-0 ${isEven ? '-left-8' : '-right-8'} w-1 h-full bg-gradient-to-b from-purple-500 via-blue-500 to-transparent opacity-30`}></div>
      
      <motion.div
        variants={fadeIn("up", "spring", index * 0.2, 0.8)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="relative"
      >
        {/* Project Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${isEven ? 'from-purple-500 to-blue-500' : 'from-blue-500 to-purple-500'} flex items-center justify-center text-white font-bold text-lg`}>
              {index + 1}
            </div>
            <div>
              <h2 className="text-white text-[42px] font-bold leading-none">{project.name}</h2>
              <p className="text-purple-300 text-[20px] font-light">{project.subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-secondary text-sm">
            <span className="bg-gray-800/50 px-3 py-1 rounded-full">{project.year}</span>
            <span className="bg-gray-800/50 px-3 py-1 rounded-full">{project.duration}</span>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
          {/* Cover Image & Info */}
          <div className={!isEven ? 'lg:col-start-2' : ''}>
            <Tilt
              options={{
                max: 15,
                scale: 1.02,
                speed: 400
              }}
              className="relative group"
            >
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-1 backdrop-blur-sm">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={project.coverImage}
                    alt={`${project.name} cover`}
                    className={`w-full ${
                      project.id === 'xalli' || project.id === 'armspeed' ? 'h-[800px]' : 'h-[500px]'
                    } object-cover transition-transform duration-700 group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="flex items-center justify-between">
                        <div className="flex gap-3">
                          {project.live_demo && (
                            <button
                              onClick={() => window.open(project.live_demo, "_blank")}
                              className="bg-gradient-to-r from-green-500 to-emerald-500 px-4 py-2 rounded-full text-white text-sm font-medium hover:scale-105 transition-transform"
                            >
                              {t.projectContent.liveDemo}
                            </button>
                          )}
                          <button
                            onClick={() => window.open(project.source_code_link, "_blank")}
                            className="bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 rounded-full text-white text-sm font-medium hover:scale-105 transition-transform flex items-center gap-2"
                          >
                            <img src={github} alt="github" className="w-4 h-4 filter invert" />
                            {t.projectContent.code}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm"></div>
              </div>
            </Tilt>
          </div>

          {/* Project Details */}
          <div className={!isEven ? 'lg:col-start-1' : ''}>
            <div className="space-y-8">
              {/* Description */}
              <div>
                <h3 className="text-white text-[26px] font-semibold mb-4">{t.projectContent.aboutProject}</h3>
                <p className="text-secondary text-[19px] leading-relaxed mb-6">
                  <span dangerouslySetInnerHTML={{ __html: project.longDescription }} />
                </p>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="text-white text-[22px] font-semibold mb-4">{t.projectContent.technologiesUsed}</h4>
                <div className="flex flex-wrap gap-3">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-gradient-to-r from-gray-800/80 to-gray-700/80 border border-gray-600/40 px-4 py-2 rounded-full text-gray-300 text-sm font-medium backdrop-blur-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="text-white text-[22px] font-semibold mb-4">{t.projectContent.keyFeatures}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-center gap-3 text-secondary"
                    >
                      <div className="w-2 h-2 bg-purple-500 rounded-full flex-shrink-0"></div>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div>
                <div className="flex flex-wrap gap-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag.name}
                      className={`px-4 py-2 rounded-full text-sm font-medium ${tag.color} bg-gradient-to-r from-gray-800/50 to-gray-700/50 border border-gray-600/30`}
                    >
                      #{tag.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Screenshots Gallery */}
        {project.screenshots && project.screenshots.length > 0 && (
          <motion.div
            variants={fadeIn("up", "spring", (index + 1) * 0.2, 0.6)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className={project.id === 'xalli' ? 'mt-8' : project.id === 'teocalli' ? 'mt-8' : 'mt-4'}
          >
            <h4 className="text-white text-[28px] font-semibold mb-8 text-center">
              {project.name} {t.projectContent.screenshots}
            </h4>
            <div className={`grid gap-6 ${
              project.screenshots.length >= 3 
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                : project.screenshots.length === 2 
                  ? 'grid-cols-1 lg:grid-cols-2' 
                  : 'grid-cols-1'
            }`}>
              {project.screenshots.map((screenshot, screenshotIndex) => (
                <motion.div
                  key={screenshotIndex}
                  variants={fadeIn("up", "spring", screenshotIndex * 0.1, 0.4)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.1 }}
                  className="relative group cursor-pointer"
                  onMouseEnter={() => setHoveredScreenshot(screenshotIndex)}
                  onMouseLeave={() => setHoveredScreenshot(null)}
                  onClick={() => {
                    setLightboxImage(screenshot);
                    setLightboxProject(project);
                  }}
                >
                  <div className="relative overflow-hidden rounded-2xl bg-tertiary p-1 shadow-xl">
                    <div className="relative overflow-hidden rounded-xl">
                      <img
                        src={screenshot}
                        alt={`${project.name} screenshot ${screenshotIndex + 1}`}
                        className={`w-full ${
                          project.id === 'xalli' ? 'h-[600px]' : 
                          project.id === 'teocalli' ? 'h-[550px]' : 'h-[350px]'
                        } object-cover transition-all duration-500 ${
                          hoveredScreenshot === screenshotIndex ? 'scale-110 brightness-110' : 'scale-100'
                        }`}
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t from-purple-900/60 via-transparent to-transparent transition-opacity duration-300 ${
                        hoveredScreenshot === screenshotIndex ? 'opacity-100' : 'opacity-0'
                      }`}>
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="flex items-center justify-between">
                            <span className="text-white font-medium text-sm bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                              {t.projectContent.screenshot} {screenshotIndex + 1}
                            </span>
                            <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={`absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`}></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
        
        {/* Lightbox */}
        {lightboxImage && (
          <div 
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => {
              setLightboxImage(null);
              setLightboxProject(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className={`relative w-full h-auto ${
                lightboxProject?.id === 'teocalli' 
                  ? 'max-w-4xl max-h-[85vh]' 
                  : 'max-w-lg max-h-[85vh]'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxImage}
                alt="Screenshot expanded"
                className="w-full h-full object-contain rounded-xl"
              />
              <button
                onClick={() => {
              setLightboxImage(null);
              setLightboxProject(null);
            }}
                className="absolute top-4 right-4 w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors shadow-lg border-2 border-white/20"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </motion.div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

const Works = () => {
  const { language } = useLanguage();
  const projects = getTranslatedProjects(language);
  const t = translations[language];

  return (
    <div className="relative min-h-screen">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500/8 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 right-10 w-80 h-80 bg-blue-500/8 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-purple-500/6 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Header Section */}
      <motion.div
        variants={textVariant()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative z-10 mb-20"
      >
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-16 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent rounded-full"></div>
            <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full animate-pulse"></div>
            <div className="w-16 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent rounded-full"></div>
          </div>
          <p className={`${styles.sectionSubText} text-purple-300 mb-2`}>{t.projects.subtitle}</p>
          <h1 className={`${styles.sectionHeadText} bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent mb-8`}>
            {t.projects.title}
          </h1>
          <motion.p
            variants={fadeIn("", "", 0.2, 1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="text-secondary text-[20px] max-w-4xl mx-auto leading-[32px] font-light"
          >
            {t.projects.description}
          </motion.p>
        </div>
      </motion.div>
      
      {/* Projects Showcase */}
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {projects.map((project, index) => (
          <ProjectShowcase
            key={project.id}
            project={project}
            index={index}
            translations={t}
          />
        ))}
      </div>
      
      {/* Bottom Spacer */}
      <div className="h-20"></div>
    </div>
  )
}

export default SectionWrapper(Works, "projects");