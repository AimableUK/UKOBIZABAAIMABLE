import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import malosHaven from "../../assets/malosHaven.png";
import brainpage from "../../assets/brainpage.png";
import classlink from "../../assets/classlink.png";
import togetha from "../../assets/togetha.png";
import velora from "../../assets/noimg.jpg";
import nivra from "../../assets/nivra.png";
import malosFlix from "../../assets/malosFlix.png";
import tastyMundo from "../../assets/tastyMundo.png";
import bija from "../../assets/Bija.png";
import malos from "../../assets/Malos.png";
import monet from "../../assets/Monet.png";
import parkAfrica from "../../assets/parkAfrica.png";
import recital from "../../assets/recital.png";
import inzuconnect from "../../assets/inzuconnect.png";
import simba from "../../assets/simba.png";
import yanibi from "../../assets/yanibi.png";
import mboni from "../../assets/mboni.png";
import ihema from "../../assets/ihema.png";

const projects = [
  { name: "Ihema", desc: "Track Money owed to you", url: "https://www.ihema.app", img: ihema },
  { name: "Recital", desc: "Personal Reading & Speech Studio", url: "https://recital-app.vercel.app", img: recital },
  { name: "Mboni", desc: "Rwanda Analytical Workspace", url: "https://mboni-app.vercel.app", img: mboni },
  { name: "Inzu Connect", desc: "Property Management System", url: "https://inzuconnect.com", img: inzuconnect },
  { name: "Simba Supermarket", desc: "Supermarket website reimagined", url: "https://simba-rwanda.vercel.app", img: simba },
  { name: "Yanibi", desc: "An Artist Website", url: "https://yanibi.vercel.app", img: yanibi },
  { name: "MONET", desc: "AI Website Builder", url: "https://monet-app.vercel.app", img: monet },
  { name: "ParkAfrica", desc: "Smart Parking Management System", url: "https://park-africa.vercel.app", img: parkAfrica },
  { name: "BIJA", desc: "Digital Agency", url: "https://bija-group.vercel.app", img: bija },
  { name: "Malos Technologies", desc: "Engineering Digital Future", url: "https://malos-technologies.vercel.app", img: malos },
  { name: "Malos Haven", desc: "Property Management System", url: "https://malos-haven.vercel.app/", img: malosHaven },
  { name: "Brain Page", desc: "Library Management System", url: "https://brain-page.vercel.app/", img: brainpage },
  { name: "Class Link", desc: "School Management System", url: "https://github.com/AimableUK/Class-Link", img: classlink, docs: true },
  { name: "Togetha", desc: "A real-time space where teams sketch, plan, and share ideas", url: "https://togetha-app.vercel.app/", img: togetha },
  { name: "Velora", desc: "Online E-commerce Store with PayPal Integration", url: "https://github.com/AimableUK/Velora", img: velora, docs: true, faded: true },
  { name: "Nivra", desc: "Super intuitive modern weather forecast", url: "https://nivra.vercel.app/", img: nivra },
  { name: "Malos Flix", desc: "A movie streaming website", url: "https://malos-flix.vercel.app/", img: malosFlix },
  { name: "Tasty Mundo", desc: "AI Powered Recipes", url: "https://tasty-mundo-ai.vercel.app/", img: tastyMundo },
];

const Projects = () => {
  return (
    <div className="w-full flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-serif font-semibold">Projects</h2>
        <span className="w-16 h-[4px] bg-primaryText rounded"></span>
        <span className="w-8 h-[4px] bg-primaryBorder rounded"></span>
      </div>

      <div className="grid grid-cols-1 min-[560px]:grid-cols-2 xl:grid-cols-3 gap-4 w-full">
        {projects.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group detail-box flex flex-col overflow-hidden rounded-xl border border-primaryBorder/40 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-primaryBorder transition-all duration-300"
          >
            <div className="overflow-hidden aspect-[16/10] bg-black/5">
              <img
                src={p.img}
                alt={`${p.name} project`}
                loading="lazy"
                className={`w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ${
                  p.faded ? "opacity-10" : ""
                }`}
              />
            </div>
            <div className="flex flex-col gap-1 p-4 flex-1">
              <h3 className="font-bold text-base leading-tight">{p.name}</h3>
              <p className="text-sm opacity-75 leading-snug flex-1">{p.desc}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primaryBorder group-hover:gap-2">
                {p.docs ? (
                  <>
                    <FiGithub /> View on GitHub
                  </>
                ) : (
                  <>
                    Visit site <FiArrowUpRight />
                  </>
                )}
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Projects;
