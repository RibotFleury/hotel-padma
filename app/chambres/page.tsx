import Link from "next/link";
import { hotel, rooms } from "@/data/hotel";
import RoomCarousel from "@/components/RoomCarousel";

export default function Chambres() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-14">
      <h1 className="text-4xl font-bold">Nos chambres</h1>
      <p className="mt-3 text-stone-600">
        Des chambres confortables à partir de {hotel.nightFrom.toLocaleString("fr-FR")} FCFA la nuit.
        Check-in : {hotel.checkIn} — Départ : {hotel.checkOut}. Service en chambre 24h/24.
      </p>
      <video controls className="w-full rounded mt-8" src="/videos/video-chambres.mp4">
  Votre navigateur ne peut pas lire cette vidéo.
</video>
<p className="mt-3 text-stone-600">
  Bon à savoir : réduction en cas de long séjour, et accès par carte magnétique.
  Renseignez-vous à la réception au {hotel.phone}.
</p>

      <div className="grid gap-6 md:grid-cols-3 mt-10">
        {rooms.map((room) => (
          <article key={room.id} className="border rounded-lg p-6 shadow-sm flex flex-col">
            <RoomCarousel images={room.images} name={room.name} />
            <h2 className="text-2xl font-bold">{room.name}</h2>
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

      <p className="mt-10 text-stone-600">
        Une question sur une chambre ? Appelez la réception au {hotel.phone}, {hotel.openingHours}.
      </p>
    </div>
  );
}