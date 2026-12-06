import { hotel } from "@/data/hotel";

export default function Contact() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-14">
      <h1 className="text-4xl font-bold">Contact</h1>
      <p className="mt-3 text-stone-600">
        Une question, une réservation, un événement ? L&apos;équipe de la réception vous répond, {hotel.openingHours}.
      </p>

      <div className="grid gap-6 md:grid-cols-2 mt-10">
        <div className="border rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-bold">L&apos;hôtel</h2>
          <p className="mt-3">{hotel.address}</p>
          <p className="mt-2">Tél principal : <strong>{hotel.phone}</strong></p>
          <p className="mt-2">Autres numéros :</p>
          <ul className="mt-1 space-y-1">
            {hotel.phones.map((p) => (
              <li key={p}>
                <a href={`tel:${p.replace(/\s/g, "")}`} className="text-amber-700 underline">{p}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="border rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-bold">Horaires</h2>
          <p className="mt-3">Réception : {hotel.openingHours}</p>
          <p className="mt-2">Check-in : {hotel.checkIn}</p>
          <p className="mt-2">Départ : {hotel.checkOut}</p>
          <p className="mt-2">Restaurant et lounge : ouverts 24h/24</p>
          <a
            href={`https://wa.me/${hotel.whatsappDev}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 bg-green-600 text-white font-bold px-6 py-3 rounded"
          >
            Écrire sur WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}