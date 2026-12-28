const About = () => {
  return (
    <div className="w-full flex items-center">
      <div className="w-full lg:w-[90%] mx-auto px-4 sm:px-10 lg:px-0 flex flex-col gap-6 pt-5 pb-20">
        {/* Title */}
        <div className="flex flex-col gap-2 mb-4">
          <h2 className="text-4xl font-serif font-semibold">About Me</h2>
          <span className="w-16 h-[4px] bg-primaryText rounded"></span>
          <span className="w-8 h-[4px] bg-primaryBorder rounded"></span>
        </div>

        {/* Description */}
        <p className="text-lg">
          I'm a <strong>Business Development & Operations Professional</strong>{" "}
          with a technical background in software development. I focus on
          driving <strong>product growth</strong>, improving{" "}
          <strong>business processes</strong>, developing{" "}
          <strong>customer relationships</strong>, and aligning technology
          solutions with business needs. Based in Kigali, Rwanda.
        </p>

        {/* Experience */}
        <div className="flex flex-col gap-4">
          <h3 className="text-2xl font-bold">Experience</h3>
          <div>
            <h4 className="text-lg font-semibold">
              Product & Business Development Lead
            </h4>
            <p className="text-sm opacity-80">Malos Tech Ltd | 2026 - Present</p>
            <ul className="list-disc pl-5 mt-1">
              <li>Coordinate digital product development.</li>
              <li>Carry out customer outreach and product demonstrations.</li>
              <li>Support the onboarding of new customers.</li>
              <li>Contribute to market research, pricing and business planning.</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold">Backend Engineer Intern</h4>
            <p className="text-sm opacity-80">
              A2SV (Africa to Silicon Valley) | July 2026 - Present
            </p>
            <ul className="list-disc pl-5 mt-1">
              <li>Build and maintain REST APIs using Go (Gin), Node.js and Django.</li>
              <li>
                Work with PostgreSQL, MongoDB and Redis using clean architecture
                patterns.
              </li>
              <li>Collaborate through Git, code reviews and agile workflows.</li>
              <li>Take part in structured technical training and peer programming.</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold">Sales & Operations Assistant</h4>
            <p className="text-sm opacity-80">PHOIBE HARD Co. Ltd | 3+ years</p>
            <ul className="list-disc pl-5 mt-1">
              <li>Handled customer inquiries and sales of hardware products.</li>
              <li>Calculated purchase totals and prepared receipts.</li>
              <li>Verified expected payments from customers.</li>
              <li>Supported daily sales and business operations.</li>
            </ul>
          </div>
        </div>

        {/* Education */}
        <div className="flex flex-col gap-2">
          <h3 className="text-2xl font-bold">Education</h3>
          <div>
            <h4 className="text-lg font-semibold">
              Bachelor of Information Technology - Software Engineering
            </h4>
            <p className="text-sm opacity-80">
              Adventist University of Central Africa, Kigali | 2025 - Present
            </p>
          </div>
        </div>

        {/* Training */}
        <div className="flex flex-col gap-2">
          <h3 className="text-2xl font-bold">Professional Training</h3>
          <div>
            <h4 className="text-lg font-semibold">HubSpot Academy</h4>
            <p className="text-sm opacity-80">
              Inbound Sales | Inbound Marketing
            </p>
          </div>
        </div>

        {/* Additional */}
        <div className="flex flex-col gap-1">
          <p>
            <strong>Interests:</strong> Travelling, Fitness, Learning New Skills
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
