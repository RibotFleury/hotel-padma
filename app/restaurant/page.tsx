import Link from "next/link";
import { hotel, restaurant } from "@/data/hotel";

export default function Restaurant() {
  return (
    <div className="bg-stone-950 text-white">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:py-24 text-center">
        <p className="text-amber-400 font-bold tracking-[0.3em] text-sm">DOUALA — NKOLBONG</p>
        <h1 className="text-5xl md:text-7xl font-bold mt-4">{restaurant.name}</h1>
        <p className="text-xl mt-4 text-stone-300 max-w-2xl mx-auto">
          Cuisine camerounaise, africaine et internationale, servie sur place ou en livraison.
          Ouvert 24h/24, 7j/7.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <span className="border border-amber-400/60 text-amber-300 px-4 py-2 rounded-full text-sm font-bold">🇨🇲 Cuisine camerounaise</span>
          <span className="border border-amber-400/60 text-amber-300 px-4 py-2 rounded-full text-sm font-bold">🌍 Cuisine africaine</span>
          <span className="border border-amber-400/60 text-amber-300 px-4 py-2 rounded-full text-sm font-bold">🍽️ Cuisine internationale</span>
          <span className="border border-amber-400/60 text-amber-300 px-4 py-2 rounded-full text-sm font-bold">🛵 Livraison</span>
        </div>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <a
            href={`https://wa.me/${hotel.whatsappDev}?text=${encodeURIComponent("Bonjour PADMA HOTEL, je veux réserver une table au restaurant.")}`}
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

      {/* Vraies photos — salle et buffet */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid gap-4 md:grid-cols-2">
          <img src="/images/restaurant-salle.jpg" alt="La salle du restaurant" className="w-full h-64 md:h-80 object-cover rounded-2xl" />
          <img src="/images/restaurant-buffet.jpg" alt="Le buffet" className="w-full h-64 md:h-80 object-cover rounded-2xl" />
        </div>
      </section>

      {/* Buffet vedette */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="border-2 border-amber-400 rounded-2xl p-8 md:p-10 bg-gradient-to-br from-amber-500/10 to-transparent">
          <p className="text-amber-400 font-bold tracking-widest text-sm">SERVICE LIBRE • MENU DU JOUR</p>
          <h2 className="text-3xl md:text-5xl font-bold mt-3">
            Buffet — {restaurant.buffetPrice.toLocaleString("fr-FR")} FCFA
          </h2>
          <p className="mt-4 text-stone-300 text-lg">
            Le buffet en service libre, avec le menu du jour. Servez-vous, régalez-vous.
          </p>
          <a
            href={`https://wa.me/${hotel.whatsappDev}?text=${encodeURIComponent("Bonjour PADMA HOTEL, je veux réserver pour le buffet.")}`}
            className="inline-block mt-8 bg-amber-500 text-stone-900 font-bold px-6 py-3 rounded"
          >
            Je réserve pour le buffet
          </a>
        </div>
      </section>

      {/* Vidéo des plats */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold text-center">Nos plats en vidéo</h2>
        <video controls className="w-full rounded-2xl mt-8" src="/videos/video-restaurant.mp4">
          Votre navigateur ne peut pas lire cette vidéo.
        </video>
      </section>

      {/* La carte */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold text-center">La carte</h2>
        <p className="text-center text-stone-400 mt-2">Prix à partir de — complément au choix.</p>
        <div className="grid gap-4 md:grid-cols-2 mt-8">
          {[
            { name: "Ndolé", price: 4000 },
            { name: "Rôti de poulet", price: 3500 },
            { name: "Rôti de crevette", price: 6000 },
            { name: "Purée de pomme", price: 1500 },
            { name: "Sole meunière", price: 5000 },
            { name: "Porc rôti", price: 3500 },
            { name: "Poulet braisé", price: 7000 },
            { name: "Bar basquaise", price: 7000 },
          ].map((dish) => (
            <div key={dish.name} className="border border-white/15 rounded-2xl p-5 flex justify-between items-center gap-4">
              <p className="font-bold text-lg">{dish.name}</p>
              <p className="text-amber-400 font-bold text-lg whitespace-nowrap">
                dès {dish.price.toLocaleString("fr-FR")} FCFA
              </p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-stone-400">
          Et aussi : émincé de bœuf, légumes sautés, poulet aux oignons, riz sauté du chef, entrée et dessert.
        </p>
      </section>

      {/* Formules + réceptions privées */}
      <section className="max-w-6xl mx-auto px-4 pb-16 grid gap-6 md:grid-cols-2">
        <div className="border border-white/15 rounded-2xl p-8">
          <h2 className="text-2xl font-bold">Formules</h2>
          <ul className="mt-5 space-y-3 text-stone-300">
            <li>
              👨‍👩‍👧‍👦 <span className="font-bold text-white">Repas en famille :</span> dès{" "}
              {restaurant.familyFrom.toLocaleString("fr-FR")} FCFA
            </li>
            <li>
              🛵 <span className="font-bold text-white">Livraison :</span> possible, appelez la réception au{" "}
              {hotel.phone}
            </li>
            <li>
              🕐 <span className="font-bold text-white">Ouvert :</span> 24h/24, 7j/7
            </li>
          </ul>
        </div>

        <div className="border border-white/15 rounded-2xl p-8">
          <h2 className="text-2xl font-bold">Réceptions privées</h2>
          <p className="mt-3 text-stone-300">
            Dîners en famille, anniversaires, réunions d&apos;affaires et réceptions privées :
            le restaurant accueille vos grandes occasions.
          </p>
          <a
            href={`https://wa.me/${hotel.whatsappDev}?text=${encodeURIComponent("Bonjour PADMA HOTEL, je veux organiser un événement privé au restaurant. Pouvez-vous me faire un devis ?")}`}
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
        <Link href="/lounge-evenements" className="inline-block mt-6 font-bold text-amber-400 underline">
          Découvrir le Lounge Prestige →
        </Link>
      </section>
    </div>
  );
}