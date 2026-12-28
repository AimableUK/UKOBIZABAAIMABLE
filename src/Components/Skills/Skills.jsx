import { FaPython, FaNodeJs, FaAws, FaHubspot } from "react-icons/fa";
import {
  FaChartLine,
  FaHandshake,
  FaBullhorn,
  FaUserPlus,
  FaSearch,
  FaBalanceScale,
  FaChessKnight,
  FaCogs,
  FaLaptopCode,
  FaUsers,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiGithubactions,
  SiDjango,
  SiMui,
  SiShadcnui,
  SiExpress,
  SiSocketdotio,
  SiMongodb,
  SiMysql,
  SiRedis,
  SiDocker,
  SiRabbitmq,
  SiGin,
} from "react-icons/si";
import { FaGolang } from "react-icons/fa6";
import { FiFigma } from "react-icons/fi";
import { BiLogoTypescript, BiLogoPostgresql } from "react-icons/bi";
import { RiTailwindCssFill } from "react-icons/ri";
import { DiGoogleCloudPlatform } from "react-icons/di";
import { GrDeploy } from "react-icons/gr";
import { GiChargingBull } from "react-icons/gi";

const icon = "w-5 h-5";

const business = [
  { icon: <FaChartLine className={icon} />, name: "Business Development" },
  { icon: <FaHandshake className={icon} />, name: "Sales & CRM" },
  { icon: <FaBullhorn className={icon} />, name: "Lead Generation" },
  { icon: <FaUserPlus className={icon} />, name: "Client Acquisition" },
  { icon: <FaSearch className={icon} />, name: "Market Research" },
  { icon: <FaBalanceScale className={icon} />, name: "Negotiation" },
  { icon: <FaChessKnight className={icon} />, name: "Business Strategy" },
  { icon: <FaCogs className={icon} />, name: "Business Operations" },
  { icon: <FaLaptopCode className={icon} />, name: "Digital Business Solutions" },
];

const technical = [
  {
    title: "Languages",
    items: [
      { icon: <BiLogoTypescript className={icon} />, name: "TypeScript" },
      { icon: <FaPython className={icon} />, name: "Python" },
      { icon: <FaGolang className={icon} />, name: "Go" },
    ],
  },
  {
    title: "Front-end & Design",
    items: [
      { icon: <SiNextdotjs className={icon} />, name: "Next.js" },
      { icon: <RiTailwindCssFill className={icon} />, name: "Tailwind CSS" },
      { icon: <SiMui className={icon} />, name: "MUI" },
      { icon: <SiShadcnui className={icon} />, name: "shadcn/ui" },
      { icon: <FiFigma className={icon} />, name: "Figma" },
    ],
  },
  {
    title: "Back-end",
    items: [
      { icon: <SiDjango className={icon} />, name: "Django" },
      { icon: <FaNodeJs className={icon} />, name: "Node.js" },
      { icon: <SiExpress className={icon} />, name: "Express.js" },
      { icon: <SiGin className={icon} />, name: "Gin" },
      { icon: <SiSocketdotio className={icon} />, name: "Socket.io" },
      { icon: <GiChargingBull className={icon} />, name: "BullMQ" },
      { icon: <SiRabbitmq className={icon} />, name: "RabbitMQ" },
    ],
  },
  {
    title: "Databases",
    items: [
      { icon: <BiLogoPostgresql className={icon} />, name: "PostgreSQL" },
      { icon: <SiMongodb className={icon} />, name: "MongoDB" },
      { icon: <SiMysql className={icon} />, name: "MySQL" },
      { icon: <SiRedis className={icon} />, name: "Redis" },
    ],
  },
  {
    title: "DevOps & Cloud",
    items: [
      { icon: <SiDocker className={icon} />, name: "Docker" },
      { icon: <SiGithubactions className={icon} />, name: "GitHub Actions" },
      { icon: <FaAws className={icon} />, name: "AWS" },
      { icon: <DiGoogleCloudPlatform className={icon} />, name: "GCP" },
      { icon: <GrDeploy className={icon} />, name: "CI/CD" },
    ],
  },
];

const soft = [
  "Communication",
  "Leadership",
  "Adaptability",
  "Problem Solving",
  "On-site & Remote Collaboration",
];

const Chip = ({ icon, name }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-primaryBorder/40 bg-white/60 px-3 py-1.5 text-sm font-medium text-primaryText">
    {icon}
    {name}
  </span>
);

const SectionTitle = ({ children }) => (
  <div className="flex flex-col gap-1.5 mb-4">
    <h3 className="text-2xl font-serif font-semibold">{children}</h3>
    <span className="w-12 h-[3px] bg-primaryBorder rounded"></span>
  </div>
);

const Skills = () => {
  return (
    <div className="flex flex-col gap-10 w-full">
      {/* Business */}
      <section>
        <SectionTitle>Business & Growth</SectionTitle>
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 xl:grid-cols-3 gap-3">
          {business.map((b) => (
            <div
              key={b.name}
              className="detail-box flex items-center gap-3 rounded-xl border border-primaryBorder/40 px-4 py-3 hover:border-primaryBorder hover:shadow-md transition-all duration-300"
            >
              <span className="text-primaryBorder">{b.icon}</span>
              <span className="font-semibold">{b.name}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold opacity-75">Trained at</span>
          <Chip icon={<FaHubspot className={icon} />} name="HubSpot Academy" />
          <span className="text-sm opacity-75">
            Inbound Sales · Inbound Marketing
          </span>
        </div>
      </section>

      {/* People */}
      <section>
        <SectionTitle>How I Work</SectionTitle>
        <div className="flex flex-wrap gap-2">
          {soft.map((s) => (
            <Chip key={s} icon={<FaUsers className={icon} />} name={s} />
          ))}
        </div>
      </section>

      {/* Technical */}
      <section>
        <SectionTitle>Technical Toolkit</SectionTitle>
        <div className="flex flex-col gap-4">
          {technical.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-bold uppercase tracking-wider opacity-70 mb-2">
                {group.title}
              </h4>
              <div className="flex flex-wrap gap-2">
                {group.items.map((i) => (
                  <Chip key={i.name} icon={i.icon} name={i.name} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Skills;
