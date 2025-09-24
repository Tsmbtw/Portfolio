const Hero = () => (
  <section id="home" className="pt-32 pb-20 px-6 text-center" data-aos="fade-down">
    <div className="container mx-auto">
      <h1 className="text-4xl md:text-6xl font-bold">
        Hi, I'm <span className="text-primary">Omar Hesham</span>
      </h1>
      <p className="text-xl md:text-2xl mt-4 text-gray-400" data-aos="fade-up" data-aos-delay="300">
        Sysadmin & DevOps engineer
      </p>
      <p className="mt-6 text-gray-300 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="600">
        I Build infrastructure using modern technologies
      </p>
      <a
        href="#projects"
        className="mt-10 inline-block bg-secondary text-black font-semibold px-8 py-3 rounded-lg hover:bg-opacity-90 transition"
        data-aos="zoom-in"
        data-aos-delay="900"
      >
        Take a look at my projects
      </a>
    </div>
  </section>
);

export default Hero;
