import { Link } from "react-router-dom";
import {
  FaChartLine,
  FaCogs,
  FaLaptopCode,
  FaMapMarkerAlt,
} from "react-icons/fa";

const stats = [
  { value: "3+", label: "Years in sales & operations" },
  { value: "18", label: "Projects built" },
  { value: "2", label: "Roles right now" },
];

const focus = [
  {
    icon: <FaChartLine className="w-6 h-6" />,
    title: "Business Growth",
    text: "Customer outreach, demos, onboarding and market research.",
  },
  {
    icon: <FaCogs className="w-6 h-6" />,
    title: "Operations",
    text: "Sales workflows, payments and smoother daily processes.",
  },
  {
    icon: <FaLaptopCode className="w-6 h-6" />,
    title: "Product & Tech",
    text: "Full-stack products and APIs that fit real business needs.",
  },
];

const current = [
  { role: "Product & Business Development Lead", org: "Malos Tech Ltd" },
  { role: "Backend Engineer Intern", org: "A2SV" },
];

const buttonClass =
  "font-bold text-primaryText px-6 py-3 border-primaryBorder bg-gradient-to-r from-primaryBg to-primaryBody hover:from-primaryBody hover:to-primaryBg transition-transform duration-300 rounded-lg shadow-lg hover:shadow-primaryBorder";

const Home = () => {
  return (
    <div className="w-full flex flex-col items-center text-center gap-8 py-2">
      {/* Hero */}
      <div className="flex flex-col items-center gap-3">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold border border-primaryBorder/50 rounded-full px-3 py-1">
          <FaMapMarkerAlt className="text-primaryBorder" /> Kigali, Rwanda
        </span>
        <h1 className="text-3xl md:text-4xl font-bold animate-fade-in">
          Hi, I'm Ukobizaba Aimable
        </h1>
        <p className="text-lg md:text-xl font-semibold text-primaryBorder">
          Business Development & Operations Professional
        </p>
        <p className="text-base md:text-lg max-w-xl animate-slide-up">
          With a software engineering background, I help products grow: finding
          customers, improving how businesses run, and making sure technology
          fits what the business needs.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-2">
          <Link to="/about" className={buttonClass}>
            Get Started
          </Link>
          <Link to="/contact" className={buttonClass}>
            Talk To Me
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 w-full max-w-xl">
        {stats.map((s) => (
          <div
            key={s.label}
            className="detail-box rounded-xl border border-primaryBorder/40 px-2 py-3"
          >
            <p className="text-2xl md:text-3xl font-bold">{s.value}</p>
            <p className="text-xs md:text-sm opacity-75 leading-tight mt-1">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* What I do */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-3xl text-left">
        {focus.map((f) => (
          <div
            key={f.title}
            className="detail-box rounded-xl border border-primaryBorder/40 p-4 flex flex-col gap-2 hover:-translate-y-1 hover:border-primaryBorder hover:shadow-md transition-all duration-300"
          >
            <span className="text-primaryBorder">{f.icon}</span>
            <h3 className="font-bold">{f.title}</h3>
            <p className="text-sm opacity-75">{f.text}</p>
          </div>
        ))}
      </div>

      {/* Currently */}
      <div className="w-full max-w-3xl flex flex-col items-center gap-3">
        <h2 className="text-sm font-bold uppercase tracking-wider opacity-70">
          Currently
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {current.map((c) => (
            <div
              key={c.org}
              className="rounded-full border border-primaryBorder/50 px-4 py-2 text-sm"
            >
              <strong>{c.role}</strong> · {c.org}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
