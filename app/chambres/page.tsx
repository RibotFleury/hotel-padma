import Link from "next/link";
import { hotel, rooms } from "@/data/hotel";
import RoomCarousel from "@/components/RoomCarousel";

const taglines: Record<string, string> = {
  standard: "L'essentiel, au meilleur prix",
  vip: "Plus d'espace, plus de confort",
  premium: "Notre plus belle expérience",
};

const included = [
  { icon: "📶", label: "Wi-Fi gratuit" },
  { icon: "❄️", label: "Climatisation" },
  { icon: "📺", label: "Télévision" },
  { icon: "🧊", label: "Mini-frigo" },
  { icon: "☕", label: "Bouilloire" },
  { icon: "🛎️", label: "Service en chambre 24h/24" },
  { icon: "🅿️", label: "Parking sécurisé" },
  { icon: "⚡", label: "Générateur" },
];

export default function Chambres() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-stone-950 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-20 text-center">
          <p className="text-amber-400 font-bold tracking-[0.3em] text-sm">DOUALA — NKOLBONG</p>
          <h1 className="text-5xl md:text-6xl font-bold mt-4">Nos chambres</h1>
          <p className="text-xl mt-4 text-stone-300 max-w-2xl mx-auto">
            Des chambres confortables à partir de {hotel.nightFrom.toLocaleString("fr-FR")} FCFA la nuit, avec
            service en chambre 24h/24.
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
          </div>
          <p className="mt-4 text-sm text-stone-400">
            Check-in dès 12h • Départ jusqu&apos;à 12h • Réception 24h/24
          </p>
        </div>
      </section>

      {/* Inclus dans toutes les chambres */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-3xl font-bold text-center">Dans toutes nos chambres</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {included.map((item) => (
            <div key={item.label} className="border rounded-2xl p-5 text-center">
              <p className="text-3xl">{item.icon}</p>
              <p className="font-bold mt-2 text-sm">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Vidéo */}
      <section className="bg-stone-950 text-white">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-3xl font-bold">Les chambres en vidéo</h2>
          <p className="text-stone-400 mt-2">
            Un aperçu de nos chambres, du service en chambre et de nos équipements.
          </p>
          <video controls className="w-full rounded mt-8" src="/videos/video-chambres.mp4">
            Votre navigateur ne peut pas lire cette vidéo.
          </video>
          <p className="mt-4 text-stone-300">
            Bon à savoir : réduction en cas de long séjour, et accès par carte magnétique.
          </p>
        </div>
      </section>

      {/* Les chambres */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-3xl font-bold">Choisissez votre chambre</h2>
        <p className="text-stone-600 mt-2">Trois catégories, un même accueil chaleureux.</p>
        <div className="grid gap-6 md:grid-cols-3 mt-8">
          {rooms.map((room) => (
            <article key={room.id} className="border rounded-lg p-6 shadow-sm flex flex-col">
              <RoomCarousel images={room.images} name={room.name} />
              <p className="text-amber-600 font-bold text-sm uppercase tracking-wide">{taglines[room.id]}</p>
              <h2 className="text-2xl font-bold mt-1">{room.name}</h2>
              <p className="text-amber-600 font-bold text-3xl mt-2">
                {room.price.toLocaleString("fr-FR")} FCFA
                <span className="text-base font-normal text-stone-500"> / nuit</span>
              </p>
              <p className="mt-3 text-stone-600">{room.description}</p>
              <ul className="mt-4 space-y-2 text-sm flex-1">
                {room.features.map((f) => (
                  <li key={f}>✓ {f}</li>
                ))}
              </ul>
              <Link
                href={`/reservation?chambre=${room.id}`}
                className="inline-block mt-6 text-center bg-amber-500 text-stone-900 px-4 py-3 rounded font-bold"
              >
                Réserver cette chambre
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Bon à savoir */}
      <section className="max-w-6xl mx-auto px-4 pb-14">
        <div className="bg-amber-50 rounded-2xl p-8">
          <h2 className="text-2xl font-bold">Bon à savoir</h2>
          <ul className="mt-4 space-y-2 text-stone-700">
            <li>✓ Check-in dès 12h, départ jusqu&apos;à 12h</li>
            <li>✓ Réduction en cas de long séjour — renseignez-vous à la réception</li>
            <li>✓ Accès aux chambres par carte magnétique</li>
            <li>✓ Réception ouverte 24h/24, 7j/7</li>
          </ul>
          <p className="mt-4 text-stone-700">
            Une question sur une chambre ? Appelez la réception au{" "}
            <a href={`tel:${hotel.phone.replace(/\s/g, "")}`} className="font-bold text-amber-700 underline">
              {hotel.phone}
            </a>
            , {hotel.openingHours}.
          </p>
        </div>
      </section>

      {/* Appel final à l'action */}
      <section className="bg-amber-500 text-stone-900">
        <div className="max-w-6xl mx-auto px-4 py-12 text-center">
          <h2 className="text-3xl font-bold">Une chambre vous plaît ?</h2>
          <p className="mt-2 font-bold">Réservez en une minute, ou écrivez-nous sur WhatsApp.</p>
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