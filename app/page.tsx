import Link from "next/link";
import { hotel, rooms, services, restaurant } from "@/data/hotel";
import RoomCarousel from "@/components/RoomCarousel";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-stone-900 text-white">
        <img src={hotel.heroImage} alt="PADMA HOTEL, Douala" className="w-full h-80 md:h-[520px] object-contain bg-stone-900" />
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-20 text-center">
          <p className="text-amber-400 font-bold tracking-widest">DOUALA — NKOLBONG ★ ★</p>
          <h1 className="text-4xl md:text-6xl font-bold mt-4">{hotel.name}</h1>
          <p className="text-xl mt-4 text-stone-300">{hotel.tagline}</p>
          <p className="mt-2 text-stone-300">
            En face de Santa Lucia, à quelques minutes de l&apos;aéroport — chambres confortables à partir de{" "}
            {hotel.nightFrom.toLocaleString("fr-FR")} FCFA la nuit.
          </p>
          <div className="mt-8 flex gap-4 justify-center flex-wrap">
            <Link href="/reservation" className="bg-amber-500 text-stone-900 font-bold px-6 py-3 rounded">
              Réserver une chambre
            </Link>
            <a
              href={`https://wa.me/${hotel.whatsappDev}?text=${encodeURIComponent("Bonjour PADMA HOTEL, je veux réserver une chambre.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white font-bold px-6 py-3 rounded"
            >
              💬 WhatsApp
            </a>
            <Link href="/chambres" className="border border-white px-6 py-3 rounded font-bold">
              Voir les chambres
            </Link>
          </div>
          <p className="mt-4 text-sm text-stone-400">Réception ouverte 24h/24 — réponse rapide sur WhatsApp.</p>
        </div>
      </section>

      {/* Bandeau infos pratiques */}
      <section className="bg-amber-500 text-stone-900">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap justify-center gap-x-8 gap-y-2 font-bold text-sm">
          <span>🕐 Réception 24h/24</span>
          <span>📶 Wi-Fi gratuit</span>
          <span>🅿️ Parking sécurisé</span>
          <span>✈️ À quelques minutes de l&apos;aéroport</span>
        </div>
      </section>

      {/* Pourquoi le Padma */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-3xl font-bold text-center">Pourquoi choisir le Padma ?</h2>
        <p className="text-center text-stone-600 mt-2">
          Un hôtel 2 étoiles au cœur de Nkolbong, pensé pour vous reposer, bien manger et célébrer.
        </p>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mt-8">
          <div className="border rounded-2xl p-6">
            <p className="text-3xl">📍</p>
            <h3 className="font-bold text-lg mt-3">Emplacement idéal</h3>
            <p className="text-stone-600 text-sm mt-2">
              En face de Santa Lucia, à Nkolbong, à quelques minutes de l&apos;aéroport de Douala.
            </p>
          </div>
          <div className="border rounded-2xl p-6">
            <p className="text-3xl">🛏️</p>
            <h3 className="font-bold text-lg mt-3">Confort &amp; calme</h3>
            <p className="text-stone-600 text-sm mt-2">
              Climatisation, TV, mini-frigo, bouilloire et service en chambre 24h/24.
            </p>
          </div>
          <div className="border rounded-2xl p-6">
            <p className="text-3xl">🍽️</p>
            <h3 className="font-bold text-lg mt-3">Restaurant &amp; Lounge</h3>
            <p className="text-stone-600 text-sm mt-2">
              Cuisine camerounaise et africaine, buffet à 5 000 FCFA, cocktails et musique le soir.
            </p>
          </div>
          <div className="border rounded-2xl p-6">
            <p className="text-3xl">🎉</p>
            <h3 className="font-bold text-lg mt-3">Événements &amp; soirées</h3>
            <p className="text-stone-600 text-sm mt-2">
              Dimanche des Vétérans dès 19h, anniversaires, loges VIP dès 10 000 FCFA.
            </p>
          </div>
        </div>
      </section>

      {/* Chambres */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-3xl font-bold">Nos chambres</h2>
        <p className="text-stone-600 mt-2">
          Check-in : {hotel.checkIn} — Départ : {hotel.checkOut}. Service en chambre 24h/24.
        </p>
        <div className="grid gap-6 md:grid-cols-3 mt-8">
          {rooms.map((room) => (
            <article key={room.id} className="border rounded-lg p-6 shadow-sm flex flex-col">
              <RoomCarousel images={room.images} name={room.name} />
              <h3 className="text-xl font-bold">{room.name}</h3>
              <p className="text-amber-600 font-bold text-2xl mt-2">
                {room.price.toLocaleString("fr-FR")} FCFA <span className="text-base font-normal text-stone-500">/ nuit</span>
              </p>
              <p className="mt-3 text-stone-600">{room.description}</p>
              <ul className="mt-4 space-y-1 text-sm flex-1">
                {room.features.map((f) => (
                  <li key={f}>✓ {f}</li>
                ))}
              </ul>
              <Link href={`/reservation?chambre=${room.id}`} className="inline-block mt-6 text-center bg-amber-500 text-stone-900 px-4 py-3 rounded font-bold">
                Réserver cette chambre
              </Link>
            </article>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/chambres" className="font-bold text-amber-700 underline">
            Voir toutes les chambres →
          </Link>
        </div>
      </section>

      {/* Vidéo */}
      <section className="bg-stone-950 text-white">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-3xl font-bold">Découvrez l&apos;hôtel en vidéo</h2>
          <p className="text-stone-400 mt-2">
            Façade, chambres, restaurant et Lounge Prestige : visitez le Padma en une minute.
          </p>
          <video controls className="w-full rounded mt-8" src="/videos/video-hotel.mp4">
            Votre navigateur ne peut pas lire cette vidéo.
          </video>
        </div>
      </section>

      {/* Restaurant */}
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

      {/* Lounge & événements */}
      <section className="bg-stone-950 text-white">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-3xl font-bold">Lounge Prestige &amp; Dimanche des Vétérans</h2>
          <p className="mt-3 text-stone-300 max-w-2xl">
            Cocktails, musique et terrasse au Lounge Prestige. Tous les dimanches dès 19h, le Dimanche des Vétérans
            fait danser Nkolbong — et nos loges VIP se réservent dès 10 000 FCFA.
          </p>
          <Link href="/lounge-evenements" className="inline-block mt-6 bg-amber-500 text-stone-900 font-bold px-6 py-3 rounded">
            Découvrir le lounge et les événements →
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-3xl font-bold">Nos services</h2>
        <img src="/images/accueil-apercu.jpg" alt="L'hôtel, le lounge et les chambres" className="w-full object-contain rounded mb-8 bg-stone-900" />
        <ul className="grid gap-3 md:grid-cols-2 mt-6">
          {services.map((s) => (
            <li key={s} className="border rounded px-4 py-3">✓ {s}</li>
          ))}
        </ul>
      </section>

      {/* Nous trouver — géolocalisation */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-3xl font-bold">Nous trouver</h2>
        <p className="mt-2 text-stone-600">
          En face de Santa Lucia, Nkolbong, Douala — à quelques minutes de l&apos;aéroport.
        </p>
        <iframe
          title="Carte — PADMA HOTEL, Douala"
          src={`https://maps.google.com/maps?q=${hotel.latitude},${hotel.longitude}&z=16&output=embed`}
          className="w-full h-96 rounded-2xl border-0 mt-6"
          loading="lazy"
        ></iframe>
        <div className="mt-4 flex flex-wrap gap-4">
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${hotel.latitude},${hotel.longitude}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-amber-500 text-stone-900 font-bold px-6 py-3 rounded"
          >
            Itinéraire
          </a>
          <a
            href={`https://www.google.com/maps/place/HOTEL+PADMA/@${hotel.latitude},${hotel.longitude},17z`}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-stone-900 px-6 py-3 rounded font-bold"
          >
            Ouvrir dans Google Maps
          </a>
        </div>
        <p className="mt-4 text-stone-600">
          {hotel.address} — Tél : {hotel.phone}
        </p>
      </section>

      {/* Appel final à l'action */}
      <section className="bg-amber-500 text-stone-900">
        <div className="max-w-6xl mx-auto px-4 py-12 text-center">
          <h2 className="text-3xl font-bold">Prêt à réserver votre séjour ?</h2>
          <p className="mt-2 font-bold">Chambres dès 15 000 FCFA la nuit — réponse rapide sur WhatsApp.</p>
          <div className="mt-6 flex gap-4 justify-center flex-wrap">
            <a
              href={`https://wa.me/${hotel.whatsappDev}?text=${encodeURIComponent("Bonjour PADMA HOTEL, je veux réserver une chambre.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white font-bold px-6 py-3 rounded"
            >
              💬 Écrire sur WhatsApp
            </a>
            <Link href="/reservation" className="bg-stone-900 text-white font-bold px-6 py-3 rounded">
              Réserver une chambre
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}