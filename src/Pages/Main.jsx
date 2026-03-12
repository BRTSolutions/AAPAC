import Contact from "./Contact";
import Cover from "./Cover";
import Galerie from "./Galerie";
import Partenaires from "./Partenaires";
import Programme from "./PProgramme";
import Propos from "./Propos";

const Main = () => {
  return (
    <div>
      <Cover />
      <Propos />
      <Programme/>
      <Galerie />
      <Partenaires/>
      <Contact/>
    </div>
  );
};

export default Main;
