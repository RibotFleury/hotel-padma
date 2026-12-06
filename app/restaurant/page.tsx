import Link from "next/link";
import { hotel, restaurant } from "@/data/hotel";

export default function Restaurant() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-14">
      <h1 className="text-4xl font-bold">{restaurant.name}</h1>
      <p className="mt-3 text-stone-600">
        Cuisine camerounaise, africaine et internationale, servie sur place ou en livraison.
        Ouvert 24h/24, 7j/7.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
  <img src="/images/restaurant-salle.jpg" alt="La salle du restaurant" className="w-full h-40 object-cover rounded" />
  <img src="/images/restaurant-plats.jpg" alt="Nos spécialités" className="w-full h-40 object-cover rounded" />
  <img src="/images/restaurant-buffet.jpg" alt="Le buffet" className="w-full h-40 object-cover rounded" />
  <img src="/images/restaurant-famille.jpg" alt="Repas en famille" className="w-full h-40 object-cover rounded" />
</div>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="border rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-bold">Nos spécialités</h2>
          <ul className="mt-4 space-y-2">
            {restaurant.specialties.map((s) => (
              <li key={s}>🍽️ {s}</li>
            ))}
          </ul>
          <p className="mt-4 text-stone-600">
            Et aussi : émincé de bœuf, légumes sautés, poulet aux oignons, riz sauté du chef, entrée et dessert.
          </p>
        </div>

        <div className="border rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-bold">Formules</h2>
          <p className="mt-4">
            <span className="font-bold">Buffet en service libre : </span>
            {restaurant.buffetPrice.toLocaleString("fr-FR")} FCFA, avec le menu du jour.
          </p>
          <p className="mt-3">
            <span className="font-bold">Repas en famille : </span>
            dès {restaurant.familyFrom.toLocaleString("fr-FR")} FCFA.
          </p>
          <p className="mt-3">
            <span className="font-bold">Livraison : </span>
            possible, appelez la réception au {hotel.phone}.
          </p>
          <p className="mt-3 text-stone-600">
            Le restaurant accueille aussi les dîners en famille, les anniversaires,
            les réunions d&apos;affaires et les réceptions privées.
          </p>
        </div>
      </section>

      <div className="mt-10">
        <Link href="/reservation" className="bg-amber-500 text-stone-900 font-bold px-6 py-3 rounded">
          Réserver une table
        </Link>
      </div>
    </div>
  );
}