import Image from "next/image";

const BrCard = ({ id, title, subtitle, imgSrc }) => (
  <div className="br-card" id={id}>
    <h2>{title}</h2>
    <p>{subtitle}</p>
    {imgSrc && (
      <Image
        className="card-image"
        width={480}
        height={300}
        alt="Imagen"
        src={imgSrc}
        layout="responsive"
      />
    )}
  </div>
);

export default BrCard;