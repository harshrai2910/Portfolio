import { sections } from "../../../../data/sectionsData";
import { systems } from "../../../../data/systemsData";
import { Headers } from "../../Headers";
import SystemCard from "./SystemCard";

export const Systems = () => {
  return (
    <div className="flex items-center justify-center w-full px-2 sm:px-4">
      <div className="flex items-center justify-between flex-col w-full max-w-6xl py-5 px-2 md:p-10 border-2 border-edge bg-card shadow-soft rounded-4xl">
        <Headers data={sections.find((section) => section.id === 3)} />

        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {systems.map((data) => (
            <SystemCard key={data.id} data={data} />
          ))}
        </div>
      </div>
    </div>
  );
};
