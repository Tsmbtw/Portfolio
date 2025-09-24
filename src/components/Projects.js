const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Dashboard",
      desc: "A full-stack admin panel with React, Firebase, and Chart.js.",
    },
    {
      title: "Task Manager App",
      desc: "Drag-and-drop task organizer built with React DnD and local storage.",
    },
    {
      title: "Weather Forecast",
      desc: "Real-time weather app using OpenWeather API and responsive design.",
    },
  ];

  return (
    <section id="projects" className="py-20 px-6" data-aos="fade-up">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <div
              key={i}
              className="bg-dark-light dark:bg-gray-900 p-6 rounded-xl border border-dark-border hover:shadow-lg hover:shadow-primary/20 transition-shadow duration-300"
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
              <p className="text-gray-300">{project.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
