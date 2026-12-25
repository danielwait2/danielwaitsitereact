import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiLinkedin, FiMail, FiPhone, FiDownload, FiAward, FiTrendingUp, FiCode, FiDatabase, FiBriefcase, FiUsers, FiBook } from 'react-icons/fi';
import PortfolioStatus from '../components/PortfolioStatus';
import { usePortfolio } from '../utils/portfolio';

// Kept out of the public JSON endpoint on purpose.
const phone = '(980) 250-9513';
const phoneHref = `tel:+1${phone.replace(/\D/g, '')}`;

const achievementIcons = {
  'trending-up': FiTrendingUp,
  code: FiCode,
  award: FiAward,
  database: FiDatabase,
};

// Bolds each highlight where it appears in the text; highlights are listed in order.
function HighlightedText({ text, highlights }) {
  const parts = [];
  let rest = text;
  highlights.forEach((highlight) => {
    const start = rest.indexOf(highlight);
    if (start === -1) return;
    parts.push(rest.slice(0, start));
    parts.push(<strong key={highlight} className="text-gray-900 dark:text-white">{highlight}</strong>);
    rest = rest.slice(start + highlight.length);
  });
  return <span>{parts}{rest}</span>;
}

function Bullets({ bullets }) {
  return (
    <ul className="space-y-2 text-gray-700 dark:text-gray-300">
      {bullets.map((bullet) => (
        <li key={bullet.text} className="flex items-start">
          <span className="mr-2">•</span>
          <HighlightedText {...bullet} />
        </li>
      ))}
    </ul>
  );
}

function BoldList({ items }) {
  return items.map((item, index) => (
    <React.Fragment key={item.name}>
      {index > 0 && ' || '}
      <strong className="text-gray-900 dark:text-white">{item.name}</strong>
      {item.note && ` - ${item.note}`}
    </React.Fragment>
  ));
}

function Resume() {
  const { data, error } = usePortfolio();
  const [headerRef, headerInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [achievementsRef, achievementsInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [educationRef, educationInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  if (!data) return <PortfolioStatus error={error} />;

  const { resume } = data;
  const { contact } = resume;

  return (
    <>
      <header className="min-h-[60vh] bg-black dark:bg-gray-900 flex items-center py-20">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white dark:text-white mb-2">{resume.name}</h1>
          <div className="flex flex-wrap justify-center gap-4 mb-8 text-gray-300 dark:text-gray-400">
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white dark:hover:text-white transition-colors">
              {contact.linkedin.replace('https://', '')}
            </a>
            <span>|</span>
            <a href={phoneHref} className="hover:text-white dark:hover:text-white transition-colors">
              {phone}
            </a>
            <span>|</span>
            <a href={`mailto:${contact.email}`} className="hover:text-white dark:hover:text-white transition-colors">
              {contact.email}
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-xl text-white font-semibold flex items-center space-x-2 hover:bg-white/20 transition-all border border-white/20"
            >
              <FiLinkedin />
              <span>LinkedIn</span>
            </motion.a>
            <motion.a
              href={`mailto:${contact.email}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-xl text-white font-semibold flex items-center space-x-2 hover:bg-white/20 transition-all border border-white/20"
            >
              <FiMail />
              <span>Email</span>
            </motion.a>
            <motion.a
              href={phoneHref}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-xl text-white font-semibold flex items-center space-x-2 hover:bg-white/20 transition-all border border-white/20"
            >
              <FiPhone />
              <span>Call</span>
            </motion.a>
            <motion.a
              href={resume.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-white text-black dark:bg-white dark:text-black rounded-xl font-semibold flex items-center space-x-2 shadow-lg hover:shadow-xl transition-all"
            >
              <FiDownload />
              <span>Download Full Resume</span>
            </motion.a>
          </div>
        </motion.div>
      </header>

      <section className="py-20 bg-white dark:bg-gray-900">
        <motion.div
          ref={educationRef}
          initial={{ opacity: 0, y: 20 }}
          animate={educationInView ? { opacity: 1, y: 0 } : {}}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-black dark:text-white">Professional Summary</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
              {resume.summary}
            </p>
          </div>
        </motion.div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div ref={achievementsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={achievementsInView ? { opacity: 1, y: 0 } : {}}
            className="text-4xl font-bold text-center mb-12 text-black dark:text-white"
          >
            Key Achievements
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-6">
            {resume.achievements.map((achievement, index) => {
              const Icon = achievementIcons[achievement.icon] || FiAward;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={achievementsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="card-modern p-8"
                >
                  <div className="w-16 h-16 rounded-2xl bg-black dark:bg-white flex items-center justify-center mb-6 shadow-lg">
                    <Icon className="w-8 h-8 text-white dark:text-black" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">{achievement.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{achievement.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-gray-900">
        <motion.div
          ref={educationRef}
          initial={{ opacity: 0, y: 20 }}
          animate={educationInView ? { opacity: 1, y: 0 } : {}}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <h2 className="text-4xl font-bold text-center mb-12 text-black dark:text-white flex items-center justify-center gap-3">
            <FiBook />
            Education
          </h2>
          {resume.education.map((education) => (
            <div key={education.school} className="card-modern p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">{education.school}</h3>
                  <p className="text-xl text-gray-700 dark:text-gray-300 mb-1">
                    <strong className="text-gray-900 dark:text-white">{education.degree}</strong>
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">{education.location} | {education.dates}</p>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                <p className="text-gray-700 dark:text-gray-300">
                  <BoldList items={education.scores.map((name) => ({ name }))} />
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  <BoldList items={education.honors.map((name) => ({ name }))} />
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  <BoldList items={education.activities} />
                </p>
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-gray-700 dark:text-gray-300 mb-2">
                    <strong className="text-gray-900 dark:text-white">Specialized Coursework:</strong> {education.coursework.join(', ')}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300">
                    <strong className="text-gray-900 dark:text-white">Certifications:</strong> {education.certifications.join(', ')}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={educationInView ? { opacity: 1, y: 0 } : {}}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <h2 className="text-4xl font-bold text-center mb-12 text-black dark:text-white flex items-center justify-center gap-3">
            <FiBriefcase />
            Experience
          </h2>
          <div className="space-y-8">
            {resume.experience.map((job) => (
              <div key={job.organization} className="card-modern p-8">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{job.organization}</h3>
                    <p className="text-xl text-gray-700 dark:text-gray-300 mb-1">{job.role}</p>
                    <p className="text-gray-600 dark:text-gray-400">{job.location} | {job.dates}</p>
                  </div>
                </div>
                <Bullets bullets={job.bullets} />
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="py-20 bg-white dark:bg-gray-900">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={educationInView ? { opacity: 1, y: 0 } : {}}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <h2 className="text-4xl font-bold text-center mb-12 text-black dark:text-white flex items-center justify-center gap-3">
            <FiUsers />
            Leadership & Service
          </h2>
          <div className="space-y-6">
            {resume.leadership.map((position) => (
              <div key={position.organization} className="card-modern p-8">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{position.organization}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-3">{position.role} | {position.location} | {position.dates}</p>
                <Bullets bullets={position.bullets} />
              </div>
            ))}

            <div className="card-modern p-8">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Additional Leadership and Service</h3>
              <p className="text-gray-700 dark:text-gray-300">
                {resume.additionalLeadership}
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={educationInView ? { opacity: 1, y: 0 } : {}}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <h2 className="text-4xl font-bold text-center mb-12 text-black dark:text-white">Skills & Achievements</h2>
          <div className="card-modern p-8 space-y-6">
            {resume.skills.map((skill) => (
              <div key={skill.category}>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{skill.category}</h3>
                <p className="text-gray-700 dark:text-gray-300">{skill.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </>
  );
}

export default Resume;
