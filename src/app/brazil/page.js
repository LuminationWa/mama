import "../../styles/brazil.css";
import Image from "next/image";
import BrCard from "@/components/brazil/BrCard";

const Brazil = () => {
  return (
    <main className="br-main">
      <audio controls loop>
        <source src="/music/brasil.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
      <h1>BRASILLL</h1>
      <div className="brazil container">
        <BrCard
          id={"card-1"}
          title={"¡¡¡6 millones de turistas cada año!!!"}
          imgSrc={"/img/br/simones.png"}
        />
        <BrCard id={"card-2"} imgSrc={"/img/br/Carnaval.png"} />
        <BrCard
          id={"card-4"}
          title={"Fato curioso"}
          subtitle={
            "El nombre viene del árbol de palo de Brasil, descubierto por los portugueses y con un tinte rojo intenso. Debido a esta característica y a la valiosa madera, se le dio el nombre de Terra do Brasil."
          }
        />
      </div>
    </main>
  );
};

export default Brazil;
