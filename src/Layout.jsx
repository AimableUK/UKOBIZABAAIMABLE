import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Details from "./Components/Details/Details";
import Menu from "./Components/Menu/Menu";
import DarkMode from "./Components/DarkMode/DarkMode";
import PageTitleUpdater from "./Components/TitleUpdater/TitleUpdater";
import { Analytics } from "@vercel/analytics/react";

const Layout = () => {
  const location = useLocation();
  const isNoScroll =
    location.pathname === "/projects" ||
    location.pathname === "/certificates" ||
    location.pathname === "/skills" ||
    location.pathname === "/contact";

  const outletRef = useRef(null);

  useEffect(() => {
    const section = outletRef.current;
    if (!section) return;
    // lg+: only the content panel scrolls, so reset it; smaller: bring it into view
    if (window.matchMedia("(min-width: 1024px)").matches) {
      section.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [location.pathname]);

  return (
    <div className="lg:h-screen lg:overflow-hidden">
      <PageTitleUpdater />
      <Analytics />
      {/*
        Mobile: stacked, page scrolls, nav fixed at the bottom.
        Tablet (md): profile card sticks on the left, content on the right, nav fixed at the bottom.
        Desktop (lg+): profile | content | nav, side panels stay fixed and only the content scrolls.
      */}
      <div
        className="flex flex-col items-center gap-10 mt-10 mb-24 mx-5
        md:grid md:grid-cols-[auto_minmax(0,1fr)] md:items-start md:gap-x-6 md:gap-y-0 md:mt-20 md:mx-6
        lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-stretch lg:gap-x-8 lg:h-full lg:my-0 lg:mx-0 lg:px-10 lg:py-8"
      >
        {/* Profile card */}
        <div className="md:sticky md:top-20 md:self-start lg:static lg:self-auto lg:h-full lg:flex lg:overflow-y-auto scrollbar-hide">
          <div className="lg:m-auto">
            <Details />
          </div>
        </div>

        {/* Page content */}
        <section
          ref={outletRef}
          className={`mystyle w-full min-w-0 flex flex-col items-center p-2 md:p-6 text-gray-800 border-primaryBorder bg-primaryCard border-2 rounded-md bg-white
          lg:h-full lg:overflow-y-auto lg:overflow-x-hidden lg:max-h-none scrollbar-hide
          ${isNoScroll ? "overflow-hidden overflow-y-auto max-h-[75vh] md:max-h-none md:overflow-visible" : ""}`}
        >
          <div className="mb-1 self-end">
            <DarkMode />
          </div>
          <Outlet />
        </section>

        {/* Navigation (fixed bottom bar below lg) */}
        <div className="md:col-span-2 md:h-0 lg:col-span-1 lg:h-full lg:flex lg:overflow-y-auto scrollbar-hide">
          <div className="lg:m-auto">
            <Menu />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
