import { useLocation } from "react-router-dom";
import { systems } from "../../data/systemsData";
import { SystemCardDetails } from "./SystemCardDetails";
import { Footer } from "../Footer";

export const SystemCardComponent = () => {
  const location = useLocation();
  const data = systems.find((data) => data.path === location.pathname);

  return (
    <>
      <SystemCardDetails data={data} />
      <Footer />
    </>
  );
};
