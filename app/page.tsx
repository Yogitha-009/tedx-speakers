import Image from "next/image";
import SpeakersPage from "./speakers/page";
import DisneyCardsDemo from "./DisneyCards/page";
import Link from "next/dist/client/link";

export default function Home() {
  return (
    <div className="grid items-center justify-center min-h-screen" >
      <h1 className="text-4xl font-bold mb-4">Welcome to My Next.js App!</h1>
      <h2 className="text-2xl font-semibold mb-4">Get started by editing this page</h2>
      <Link href="/speakers">View Speakers</Link>
      <Link href="/DisneyCards">View Disney Cards</Link>
    </div>
  );
}
