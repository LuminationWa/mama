import "../styles/home.css";
import Link from "next/link";

export default function Home() {
  return (
    <main className="home-main">
      <h1>Vamos aaaaaaaaaaaa</h1>
      <div className="button-container">
        <Link href="/brazil">BRASIL</Link>
        <Link href="/egypt">EGIPTO</Link>
        <Link href="/colombia">COLOMBIA</Link>
      </div>
    </main>
  );
}
