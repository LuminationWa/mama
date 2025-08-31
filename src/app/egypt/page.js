import "../../styles/egypt.css";
import Image from "next/image";

const Egypt = () => {
  return (
    <main className="eg-main">
      <audio controls loop>
        <source src="/music/egipto.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
      <h1>EGIPTOOOO</h1>
      <div className="eg-card" id="img-1">
        <Image
          className="card-image"
          width={300}
          height={300}
          alt="Imagen"
          src={"/img/egypt/simon.png"}
        />
      </div>
      <div className="eg-card" id="img-2">
        <Image
          className="card-image"
          width={300}
          height={300}
          alt="Imagen"
          src={"/img/egypt/pharaomom.png"}
        />
      </div>
      <div className="eg-card" id="img-3">
        <Image
          className="card-image"
          width={300}
          height={300}
          alt="Imagen"
          src={"/img/egypt/Simonoide.png"}
        />
      </div>
      <div className="eg-card text-card" id="text-1">
        <p>
          La dirección predominante de escritura para la cursiva egipcia era de
          derecha a izquierda, pero cuando se trataba de jeroglíficos, la
          dirección podía literalmente ser cualquiera.{" "}
        </p>
      </div>
      <div className="eg-card text-card" id="text-2">
        <p>
          El lenguaje del Antiguo Egipto todavía existe y se le denomina Copto.
        </p>
      </div>
      <div className="eg-card text-card" id="text-3">
        <p>
          En el antiguo Egipto, los gatos eran venerados por sus habilidades
          para el control de plagas y su asociación con la diosa Bastet, lo que
          llevaba a su estatus sagrado, protección bajo la ley y rituales de
          entierro elaborados como la momificación.
        </p>
      </div>
    </main>
  );
};
export default Egypt;
