const Contact = () => (
  <section
    id="contact"
    className="py-20 px-6 bg-dark-light dark:bg-black/30"
    data-aos="fade-up"
  >
    <div className="container mx-auto max-w-3xl text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-primary">Get In Touch</h2>
      <p className="text-lg mb-10">
        Feel free to reach out through any of the platforms below.
      </p>

      {/* Contact Links with Icons */}
      <div className="flex flex-col items-center space-y-6 text-xl md:text-2xl text-gray-300">
        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/omar-hesham-1a6759180/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 hover:text-secondary transition w-full max-w-xs mx-auto justify-center"
        >
          <i className="fab fa-linkedin text-3xl"></i>
          <span>LinkedIn</span>
        </a>

        {/* Email (Icon + Visible Email Text) */}
        <div className="flex items-center gap-3 w-full max-w-xs mx-auto justify-center">
          <i className="fas fa-envelope text-3xl text-secondary"></i>
          <span className="text-white">omarr.hesham98@outlook.com</span>
        </div>

        {/* GitHub */}
        <a
          href="https://github.com/Tsmbtw"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 hover:text-secondary transition w-full max-w-xs mx-auto justify-center"
        >
          <i className="fab fa-github text-3xl"></i>
          <span>GitHub</span>
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
