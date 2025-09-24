const Resume = () => {
  const experiences = [
    {
      role: "Frontend Developer",
      company: "TechWave Inc.",
      period: "Jan 2022 – Present",
      desc: "Developed responsive UIs with React and Tailwind CSS. Collaborated with UX team to improve user engagement by 40%.",
    },
    {
      role: "Junior Web Developer",
      company: "WebCraft Studio",
      period: "Jun 2020 – Dec 2021",
      desc: "Built client websites using HTML, CSS, JavaScript. Maintained version control with Git.",
    },
  ];

  const education = [
    {
      degree: "B.Sc. in Computer Science",
      school: "City University",
      year: "2016 – 2020",
      desc: "Graduated with honors. Focused on web development and algorithms.",
    },
  ];

  return (
    <section id="resume" className="py-20 px-6 bg-dark-light dark:bg-black/30" data-aos="fade-up">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">Resume</h2>

        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-6 text-secondary">Work Experience</h3>
          {experiences.map((exp, i) => (
            <div key={i} className="mb-8" data-aos="fade-left" data-aos-delay={i * 100}>
              <h4 className="text-xl font-bold">{exp.role}</h4>
              <p className="text-primary font-medium">{exp.company}</p>
              <p className="text-gray-400 text-sm mb-2">{exp.period}</p>
              <p className="text-gray-300">{exp.desc}</p>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-6 text-secondary">Education</h3>
          {education.map((edu, i) => (
            <div key={i} className="mb-8" data-aos="fade-right" data-aos-delay={i * 100}>
              <h4 className="text-xl font-bold">{edu.degree}</h4>
              <p className="text-primary font-medium">{edu.school}</p>
              <p className="text-gray-400 text-sm mb-2">{edu.year}</p>
              <p className="text-gray-300">{edu.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="/resume.pdf"
            download
            className="inline-block bg-primary text-black font-semibold px-8 py-3 rounded-lg hover:bg-opacity-90 transition shadow-lg hover:shadow-primary/30"
            data-aos="zoom-in"
          >
            📄 Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Resume;
