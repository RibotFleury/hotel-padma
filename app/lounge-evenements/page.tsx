import Link from "next/link";
import { hotel } from "@/data/hotel";

export default function LoungeEvenements() {
  return (
    <div className="bg-stone-950 text-white">
      {/* Hero — ambiance nuit */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:py-24 text-center">
        <p className="text-amber-400 font-bold tracking-[0.3em] text-sm">DOUALA — NKOLBONG</p>
        <h1 className="text-5xl md:text-7xl font-bold mt-4">Lounge Prestige</h1>
        <p className="text-xl mt-4 text-stone-300 max-w-2xl mx-auto">
          Cocktails, musique et terrasse avec vue sur la ville. Le rendez-vous des soirées de Nkolbong.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <span className="border border-amber-400/60 text-amber-300 px-4 py-2 rounded-full text-sm font-bold">🍹 Cocktails</span>
          <span className="border border-amber-400/60 text-amber-300 px-4 py-2 rounded-full text-sm font-bold">🎵 Musique</span>
          <span className="border border-amber-400/60 text-amber-300 px-4 py-2 rounded-full text-sm font-bold">🌇 Terrasse vue ville</span>
          <span className="border border-amber-400/60 text-amber-300 px-4 py-2 rounded-full text-sm font-bold">🎂 Anniversaires</span>
        </div>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <a
            href={`https://wa.me/${hotel.whatsappDev}?text=${encodeURIComponent("Bonjour PADMA HOTEL, je veux réserver une table au Lounge Prestige.")}`}
            className="bg-amber-500 text-stone-900 font-bold px-6 py-3 rounded"
          >
            Réserver une table
          </a>
          <a
            href={`tel:${hotel.phone.replace(/\s/g, "")}`}
            className="border border-white px-6 py-3 rounded font-bold"
          >
            Appeler l&apos;hôtel
          </a>
        </div>
      </section>

      {/* Galerie — l'ambiance en images */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold text-center">Le Lounge en images</h2>
        <img src="/images/lounge-mezzanine.jpg" alt="Le Lounge Prestige vu de la mezzanine" className="w-full h-64 md:h-96 object-cover rounded-2xl mt-8" />
        <div className="grid gap-4 md:grid-cols-3 mt-4">
          <img src="/images/lounge-ambiance.jpg" alt="L'ambiance du lounge" className="w-full h-64 object-cover rounded-2xl" />
          <img src="/images/lounge-soiree-masquee.jpg" alt="Soirée masquée au lounge" className="w-full h-64 object-cover rounded-2xl" />
          <img src="/images/lounge-foule.jpg" alt="La foule du lounge un soir de fête" className="w-full h-64 object-cover rounded-2xl" />
        </div>
      </section>

      {/* Événement vedette — Dimanche des Vétérans */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="border-2 border-amber-400 rounded-2xl p-8 md:p-10 bg-gradient-to-br from-amber-500/10 to-transparent">
          <p className="text-amber-400 font-bold tracking-widest text-sm">TOUS LES DIMANCHES • DÈS 19H</p>
          <h2 className="text-3xl md:text-5xl font-bold mt-3">Le Dimanche des Vétérans</h2>
          <p className="mt-4 text-stone-300 text-lg">
            Mix vidéo tous rythmes, DJs et danse. La soirée qui fait bouger Nkolbong chaque semaine.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="bg-white/10 px-4 py-2 rounded-full font-bold">🎧 DG Willy</span>
            <span className="bg-white/10 px-4 py-2 rounded-full font-bold">🎧 DJ Chris B</span>
            <span className="bg-white/10 px-4 py-2 rounded-full font-bold">🎧 DJ Harris</span>
          </div>
          <a
            href={`https://wa.me/${hotel.whatsappDev}?text=${encodeURIComponent("Bonjour PADMA HOTEL, je serai là dimanche pour le Dimanche des Vétérans.")}`}
            className="inline-block mt-8 bg-amber-500 text-stone-900 font-bold px-6 py-3 rounded"
          >
            Je viens dimanche
          </a>
        </div>
      </section>

      {/* Lounge + événements privés */}
      <section className="max-w-6xl mx-auto px-4 pb-16 grid gap-6 md:grid-cols-2">
        <div className="border border-white/15 rounded-2xl p-8">
          <h2 className="text-2xl font-bold">Le Snack Lounge</h2>
          <p className="mt-3 text-stone-300">
            Un verre, un snack, de la musique : détendez-vous en terrasse avec vue sur la ville,
            en journée comme en soirée.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-stone-300">
            <li>🍹 Cocktails et boissons fraîches</li>
            <li>🎵 Musique et ambiance</li>
            <li>🌇 Terrasse avec vue sur la ville</li>
            <li>👥 Idéal entre amis</li>
            <li>🛋️ Loges VIP : réservation à partir de 10 000 FCFA</li>
          </ul>
        </div>

        <div className="border border-white/15 rounded-2xl p-8">
          <h2 className="text-2xl font-bold">Vos événements privés</h2>
          <p className="mt-3 text-stone-300">
            Anniversaires, réunions, réceptions : le Lounge Prestige se privatise pour vos grandes occasions.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-stone-300">
            <li>🎂 Anniversaires</li>
            <li>🤝 Réunions et réceptions</li>
            <li>🎶 Cadre, musique et ambiance</li>
            <li>🍽️ Service en salle</li>
          </ul>
          <a
            href={`https://wa.me/${hotel.whatsappDev}?text=${encodeURIComponent("Bonjour PADMA HOTEL, je veux organiser un événement privé au Lounge Prestige. Pouvez-vous me faire un devis ?")}`}
            className="inline-block mt-6 border border-amber-400 text-amber-300 font-bold px-6 py-3 rounded"
          >
            Demander un devis
          </a>
        </div>
      </section>

      {/* Infos pratiques */}
      <section className="max-w-6xl mx-auto px-4 pb-16 text-center text-stone-400">
        <p>
          {hotel.address} — {hotel.openingHours} — Tél : {hotel.phone}
        </p>
        <Link href="/reservation" className="inline-block mt-6 font-bold text-amber-400 underline">
          Réserver une chambre →
        </Link>
      </section>
    </div>
  );
}