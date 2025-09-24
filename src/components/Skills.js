const Skills = () => {
  const skillCategories = [
    {
      name: 'Cloud Platforms',
      skills: ['AWS'],
    },
    {
      name: 'Infrastructure as Code (IaC)',
      skills: ['Terraform', 'Ansible'],
    },
    {
      name: 'CI/CD',
      skills: ['Jenkins'],
    },
    {
      name: 'Containerization & Orchestration',
      skills: ['Docker', 'Kubernetes', 'Helm'],
    },
    {
      name: 'Scripting & Automation',
      skills: ['Python', 'Bash'],
    },
    {
      name: 'Version Control',
      skills: ['Git', 'GitHub', 'GitLab'],
    },
    {
      name: 'Operating Systems',
      skills: ['Linux (Ubuntu, CentOS, RHEL)'],
    },
    {
      name: 'Networking & Security',
      skills: ['Firewalls', 'VPNs', 'IAM', 'SSL/TLS'],
    },
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-dark-light dark:bg-black/30" data-aos="fade-up">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">Skills</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="bg-gray-800/50 dark:bg-gray-900/50 p-6 rounded-lg backdrop-blur-sm border border-dark-border"
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              <h3 className="text-xl font-semibold mb-4 text-primary-light dark:text-primary">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-gray-700 dark:bg-gray-800 px-4 py-2 rounded-full text-sm md:text-base font-medium hover:bg-primary hover:text-white transition duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
