"use client";
import { useState } from "react";
import "../../styles/colombia.css";
import Image from "next/image";

const Colombia = () => {
  const [activeCard, setActiveCard] = useState(1);

  const handleNext = () => {
    setActiveCard((prev) => (prev < 3 ? prev + 1 : 1));
  };

  return (
    <main className="co-main">
      <audio controls loop>
        <source src="/music/colombia.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
      <h1>COLOMBIAAAA</h1>
      <div className="colombia container">
        <div
          className="co-card"
          id="co-1"
          style={{
            opacity: activeCard === 1 ? 1 : 0,
            transition: "opacity 0.5s",
          }}
        >
          <p>
            Bogotá es su capital, siendo la tercera más alta del mundo a un
            promedio de 2625 metros sobre nivel del mar.
          </p>
          <Image
            className="card-image"
            width={300}
            height={300}
            alt="Imagen"
            src={"/img/co/bogota.png"}
          />
        </div>
        <div
          className="co-card"
          id="co-2"
          style={{
            opacity: activeCard === 2 ? 1 : 0,
            transition: "opacity 0.5s",
          }}
        >
          <p>
            La esmeralda es la gema nacional colombiana. <br /> Más del 60%
            global provienen de Colombia, incluyendo algunas de las más grandes.
          </p>
          <Image
            className="card-image"
            width={300}
            height={300}
            alt="Imagen"
            src={"/img/co/emerald.png"}
          />
        </div>
        <div
          className="co-card"
          id="co-3"
          style={{
            opacity: activeCard === 3 ? 1 : 0,
            transition: "opacity 0.5s",
          }}
        >
          <Image
            className="card-image"
            width={300}
            height={300}
            alt="Imagen"
            src={"/img/co/sombrero.jpeg"}
          />
          <p>
            El sombrero volteado es una prenda característica de Colombia.
            <br />
            Simboliza el orgullo nacional.
          </p>
        </div>
        <button className="key-btn" onClick={handleNext}>
          <Image
            src={"/img/icons/arrow.png"}
            width={50}
            height={50}
            alt="key icon"
          />
        </button>
      </div>
    </main>
  );
};

export default Colombia;
