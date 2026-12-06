import Link from "next/link";
import { hotel } from "@/data/hotel";

export default function LoungeEvenements() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-14">
      <h1 className="text-4xl font-bold">Lounge & Événements</h1>
      <p className="mt-3 text-stone-600">
        Se détendre, se retrouver, célébrer : le Lounge Prestige et nos soirées vous accueillent
        au cœur de Nkolbong.
      </p>
      <img src="/images/evenement-veterans.jpg" alt="Le Bal des Vétérans au Padma Lounge" className="w-full h-64 md:h-96 object-cover rounded mt-8" />

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="border rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-bold">Lounge Prestige / Snack Lounge</h2>
          <p className="mt-3 text-stone-600">
            Cocktails, musique et détente, avec une terrasse offrant une vue sur la ville.
            L&apos;endroit idéal pour un anniversaire ou une soirée entre amis.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>🍹 Cocktails</li>
            <li>🎵 Musique et ambiance</li>
            <li>🌇 Terrasse avec vue sur la ville</li>
            <li>🎂 Anniversaires et soirées entre amis</li>
          </ul>
        </div>

        <div className="border rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-bold">Le Dimanche des Vétérans</h2>
          <p className="mt-3 text-stone-600">
            Tous les dimanches dès 19h : mix vidéo tous rythmes, DJs et danse.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>🎧 DJs : DG Willy, DJ Chris B, DJ Harris</li>
            <li>🕖 Dès 19h</li>
            <li>💃 Danse et ambiance</li>
          </ul>
          <p className="mt-4 text-stone-600">
            L&apos;hôtel accueille aussi vos événements privés : anniversaires, réunions
            et réceptions.
          </p>
        </div>
      </section>

      <div className="mt-10 flex gap-4">
        <Link href="/reservation" className="bg-amber-500 text-stone-900 font-bold px-6 py-3 rounded">
          Réserver
        </Link>
        <a
          href={`tel:${hotel.phone.replace(/\s/g, "")}`}
          className="border border-stone-900 px-6 py-3 rounded font-bold"
        >
          Appeler l&apos;hôtel
        </a>
      </div>
    </div>
  );
}