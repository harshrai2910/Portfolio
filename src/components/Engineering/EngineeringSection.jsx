import { useLocation } from "react-router-dom";
import sectionData from "../../data/headerData";
import { UniversalHeader } from "../UniversalHeader";
import { engineering } from "../../data/engineeringData";
import { Footer } from "../Footer";
import { ProjectCard } from "../origin/Origin/featuredWork/ProjectCard";

export const EngineeringSection = () => {
  const location = useLocation();

  return (
    <>
      <section className="w-full px-2 sm:px-4">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-5">
          <UniversalHeader
            data={sectionData.find((d) => d.path === location.pathname)}
          />
          {engineering.map((data) => (
            <ProjectCard
              key={data.id}
              image={data.image}
              number={data.id}
              category={data.category}
              description={data.description}
              path={data.path}
            />
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
};
