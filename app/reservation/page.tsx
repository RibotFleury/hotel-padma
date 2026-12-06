"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { hotel, rooms } from "@/data/hotel";

function ReservationForm() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("chambre") ?? "standard";
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [roomId, setRoomId] = useState(preselected);
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("2");
  const [message, setMessage] = useState("");

  const room = rooms.find((r) => r.id === roomId) ?? rooms[0];
  const nights =
    arrival && departure
      ? Math.max(0, Math.round((new Date(departure).getTime() - new Date(arrival).getTime()) / 86400000))
      : 0;

  function send(e: React.FormEvent) {
    e.preventDefault();
    const text =
      `Bonjour ${hotel.name} ! Je souhaite réserver :\n` +
      `• Chambre : ${room.name} (${room.price.toLocaleString("fr-FR")} FCFA / nuit)\n` +
      `• Arrivée : ${arrival}\n` +
      `• Départ : ${departure}${nights ? ` (${nights} nuit${nights > 1 ? "s" : ""}, total estimé ${(
        nights * room.price
      ).toLocaleString("fr-FR")} FCFA)` : ""}\n` +
      `• Voyageurs : ${guests}\n` +
      `• Nom : ${name}\n` +
      `• Téléphone : ${phone}` +
      (message ? `\n• Message : ${message}` : "");
    const url = `https://wa.me/${hotel.whatsappDev}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  }

  return (
    <form onSubmit={send} className="mt-8 space-y-5 max-w-xl">
      <div>
        <label className="font-bold">Chambre</label>
        <select value={roomId} onChange={(e) => setRoomId(e.target.value)} className="block w-full border rounded px-3 py-2 mt-1">
          {rooms.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name} — {r.price.toLocaleString("fr-FR")} FCFA / nuit
            </option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="font-bold">Arrivée</label>
          <input type="date" required value={arrival} onChange={(e) => setArrival(e.target.value)} className="block w-full border rounded px-3 py-2 mt-1" />
        </div>
        <div>
          <label className="font-bold">Départ</label>
          <input type="date" required value={departure} onChange={(e) => setDeparture(e.target.value)} className="block w-full border rounded px-3 py-2 mt-1" />
        </div>
      </div>
      <div>
        <label className="font-bold">Nombre de voyageurs</label>
        <input type="number" min={1} max={4} value={guests} onChange={(e) => setGuests(e.target.value)} className="block w-full border rounded px-3 py-2 mt-1" />
      </div>
      <div>
        <label className="font-bold">Votre nom</label>
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex : Marie Dupont" className="block w-full border rounded px-3 py-2 mt-1" />
      </div>
      <div>
        <label className="font-bold">Votre téléphone</label>
        <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Ex : +237 6 00 00 00 00" className="block w-full border rounded px-3 py-2 mt-1" />
      </div>
      <div>
        <label className="font-bold">Message (optionnel)</label>
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={3} className="block w-full border rounded px-3 py-2 mt-1" />
      </div>
      {nights > 0 && (
        <p className="bg-amber-50 border rounded px-4 py-3">
          Total estimé : <strong>{(nights * room.price).toLocaleString("fr-FR")} FCFA</strong> pour {nights} nuit{nights > 1 ? "s" : ""}.
        </p>
      )}
      <button type="submit" className="bg-amber-500 text-stone-900 font-bold px-6 py-3 rounded">
        Envoyer ma demande par WhatsApp
      </button>
      <p className="text-sm text-stone-500">
        Pendant le développement, les demandes partent vers mon numéro WhatsApp. On basculera sur celui de l&apos;hôtel à la fin.
      </p>
    </form>
  );
}

export default function Reservation() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-14">
      <h1 className="text-4xl font-bold">Réserver</h1>
      <p className="mt-3 text-stone-600">
        Remplissez le formulaire : votre demande s&apos;ouvre dans WhatsApp, prête à envoyer à l&apos;hôtel.
        Check-in : {hotel.checkIn} — Départ : {hotel.checkOut}.
      </p>
      <Suspense>
        <ReservationForm />
      </Suspense>
    </div>
  );
}