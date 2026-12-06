import Link from "next/link";
import { hotel, rooms, services, restaurant } from "@/data/hotel";

export default function Home() {
  return (
    <div>
      <section className="bg-stone-900 text-white">
        <img src={hotel.heroImage} alt="PADMA HOTEL, Douala" className="w-full h-64 md:h-96 object-cover" />
        <div className="max-w-6xl mx-auto px-4 py-20 text-center">
          <p className="text-amber-400 font-bold tracking-widest">DOUALA — NKOLBONG ★ ★</p>
          <h1 className="text-4xl md:text-6xl font-bold mt-4">{hotel.name}</h1>
          <p className="text-xl mt-4 text-stone-300">{hotel.tagline}</p>
          <p className="mt-2 text-stone-300">
            Chambres confortables à partir de {hotel.nightFrom.toLocaleString("fr-FR")} FCFA la nuit — {hotel.openingHours}
          </p>
          <div className="mt-8 flex gap-4 justify-center">
            <Link href="/reservation" className="bg-amber-500 text-stone-900 font-bold px-6 py-3 rounded">
              Réserver une chambre
            </Link>
            <Link href="/chambres" className="border border-white px-6 py-3 rounded font-bold">
              Voir les chambres
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-3xl font-bold">Nos chambres</h2>
        <p className="text-stone-600 mt-2">Check-in : {hotel.checkIn} — Départ : {hotel.checkOut}</p>
        <div className="grid gap-6 md:grid-cols-3 mt-8">
          {rooms.map((room) => (
            <article key={room.id} className="border rounded-lg p-6 shadow-sm">
              <img src={room.image} alt={room.name} className="w-full h-48 object-cover rounded mb-4" />
              <h3 className="text-xl font-bold">{room.name}</h3>
              <p className="text-amber-600 font-bold text-2xl mt-2">
                {room.price.toLocaleString("fr-FR")} FCFA <span className="text-base font-normal text-stone-500">/ nuit</span>
              </p>
              <p className="mt-3 text-stone-600">{room.description}</p>
              <ul className="mt-4 space-y-1 text-sm">
                {room.features.map((f) => (
                  <li key={f}>✓ {f}</li>
                ))}
              </ul>
              <Link href="/reservation" className="inline-block mt-5 bg-stone-900 text-white px-4 py-2 rounded font-bold">
                Réserver
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-amber-50">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-3xl font-bold">{restaurant.name}</h2>
          <p className="mt-3 text-stone-600">
            Cuisine camerounaise et africaine : {restaurant.specialties.join(", ")}.
            Buffet en service libre à {restaurant.buffetPrice.toLocaleString("fr-FR")} FCFA
            {restaurant.delivery ? ", avec possibilité de livraison." : "."}
          </p>
          <Link href="/restaurant" className="inline-block mt-5 font-bold text-amber-700 underline">
            Découvrir le restaurant →
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-3xl font-bold">Nos services</h2>
        <img src="/images/accueil-apercu.jpg" alt="L'hôtel, le lounge et les chambres" className="w-full object-contain rounded mb-8 bg-stone-900" />
        <ul className="grid gap-3 md:grid-cols-2 mt-6">
          {services.map((s) => (
            <li key={s} className="border rounded px-4 py-3">✓ {s}</li>
          ))}
        </ul>
        <p className="mt-8 text-stone-600">
          {hotel.address} — Tél : {hotel.phone}
        </p>
      </section>
    </div>
  );
}