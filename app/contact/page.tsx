"use client";

import { useState } from "react";
import Link from "next/link";
import { hotel } from "@/data/hotel";

const services = [
  "Réserver une chambre",
  "Restaurant / Buffet",
  "Lounge Prestige",
  "Événement privé",
  "Autre demande",
];

export default function Contact() {
  const [service, setService] = useState(services[0]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const sendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Bonjour PADMA HOTEL, je m'appelle ${name}. Je me renseigne sur : ${service}.${message ? `\n${message}` : ""}`;
    window.open(`https://wa.me/${hotel.whatsappDev}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="bg-stone-950 text-white">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:py-24 text-center">
        <p className="text-amber-400 font-bold tracking-[0.3em] text-sm">DOUALA — NKOLBONG</p>
        <h1 className="text-5xl md:text-7xl font-bold mt-4">Contactez-nous</h1>
        <p className="text-xl mt-4 text-stone-300 max-w-2xl mx-auto">
          Une question, une réservation, un événement ? L&apos;équipe de la réception vous répond,{" "}
          {hotel.openingHours}.
        </p>
      </section>

      {/* Formulaire de renseignement via WhatsApp */}
      <section className="max-w-2xl mx-auto px-4 pb-16">
        <div className="border border-white/15 rounded-2xl p-8">
          <h2 className="text-2xl font-bold">Se renseigner par WhatsApp</h2>
          <p className="mt-2 text-stone-400 text-sm">
            Remplissez le formulaire : votre message s&apos;ouvrira directement dans WhatsApp, prêt à envoyer.
          </p>
          <form onSubmit={sendWhatsApp} className="mt-6 space-y-5">
            <div>
              <label htmlFor="service" className="block font-bold mb-2">
                Service
              </label>
              <select
                id="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded px-4 py-3 bg-white text-stone-900 font-bold"
              >
                {services.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="nom" className="block font-bold mb-2">
                Votre nom
              </label>
              <input
                id="nom"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex : Marie Ngo Bell"
                className="w-full rounded px-4 py-3 bg-white text-stone-900 placeholder:text-stone-500"
              />
            </div>
            <div>
              <label htmlFor="message" className="block font-bold mb-2">
                Votre message
              </label>
              <textarea
                id="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ex : Je veux réserver une chambre VIP du 20 au 22 décembre pour 2 personnes."
                className="w-full rounded px-4 py-3 bg-white text-stone-900 placeholder:text-stone-500"
              />
            </div>
            <button type="submit" className="w-full bg-green-600 text-white font-bold px-6 py-4 rounded text-lg">
              💬 Envoyer sur WhatsApp
            </button>
            <p className="text-center text-sm text-stone-400">
              Vous serez redirigé vers WhatsApp, sans inscription.
            </p>
          </form>
        </div>
      </section>

      {/* Actions rapides */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold text-center">Que voulez-vous faire ?</h2>
        <div className="grid gap-4 md:grid-cols-3 mt-8">
          <a
            href={`https://wa.me/${hotel.whatsappDev}?text=${encodeURIComponent("Bonjour PADMA HOTEL, je veux réserver une chambre.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/15 rounded-2xl p-6 block hover:border-amber-400"
          >
            <p className="text-3xl">🛏️</p>
            <h3 className="font-bold text-xl mt-3">Réserver une chambre</h3>
            <p className="text-stone-400 text-sm mt-2">À partir de 15 000 FCFA la nuit.</p>
          </a>
          <a
            href={`https://wa.me/${hotel.whatsappDev}?text=${encodeURIComponent("Bonjour PADMA HOTEL, je veux réserver une table au restaurant.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/15 rounded-2xl p-6 block hover:border-amber-400"
          >
            <p className="text-3xl">🍽️</p>
            <h3 className="font-bold text-xl mt-3">Réserver une table</h3>
            <p className="text-stone-400 text-sm mt-2">Buffet en service libre dès 5 000 FCFA.</p>
          </a>
          <a
            href={`https://wa.me/${hotel.whatsappDev}?text=${encodeURIComponent("Bonjour PADMA HOTEL, je veux organiser un événement privé. Pouvez-vous me faire un devis ?")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/15 rounded-2xl p-6 block hover:border-amber-400"
          >
            <p className="text-3xl">🎉</p>
            <h3 className="font-bold text-xl mt-3">Organiser un événement</h3>
            <p className="text-stone-400 text-sm mt-2">Anniversaires, réunions, réceptions.</p>
          </a>
        </div>
      </section>

      {/* Coordonnées */}
      <section className="max-w-6xl mx-auto px-4 pb-16 grid gap-6 md:grid-cols-3">
        <div className="border border-white/15 rounded-2xl p-8">
          <h2 className="text-2xl font-bold">💬 WhatsApp</h2>
          <p className="mt-3 text-stone-300">Le plus rapide pour réserver.</p>
          <a
            href={`https://wa.me/${hotel.whatsappDev}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 text-green-400 font-bold text-lg underline"
          >
            {hotel.phone}
          </a>
        </div>

        <div className="border border-white/15 rounded-2xl p-8">
          <h2 className="text-2xl font-bold">📞 Appeler</h2>
          <ul className="mt-4 space-y-2">
            {hotel.phones.map((p) => (
              <li key={p}>
                <a href={`tel:${p.replace(/\s/g, "")}`} className="text-amber-400 font-bold underline">
                  {p}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-stone-400">{hotel.address}</p>
        </div>

        <div className="border border-white/15 rounded-2xl p-8">
          <h2 className="text-2xl font-bold">🕐 Horaires</h2>
          <p className="mt-4 text-stone-300">Réception : {hotel.openingHours}</p>
          <p className="mt-2 text-stone-300">Check-in : {hotel.checkIn}</p>
          <p className="mt-2 text-stone-300">Départ : {hotel.checkOut}</p>
          <p className="mt-2 text-stone-300">Restaurant et lounge : ouverts 24h/24</p>
        </div>
      </section>

      {/* Nous trouver */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold">Nous trouver</h2>
        <p className="mt-2 text-stone-400">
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
            className="border border-white px-6 py-3 rounded font-bold"
          >
            Ouvrir dans Google Maps
          </a>
        </div>
      </section>

      {/* Infos pratiques */}
      <section className="max-w-6xl mx-auto px-4 pb-16 text-center text-stone-400">
        <p>
          {hotel.address} — Tél : {hotel.phone}
        </p>
        <Link href="/reservation" className="inline-block mt-6 font-bold text-amber-400 underline">
          Réserver une chambre →
        </Link>
      </section>
    </div>
  );
}