"use client";
import { useState } from "react";
import Link from "next/link";
import { hotel, rooms, restaurant } from "@/data/hotel";

type Msg = { from: "user" | "bot"; text: string };

function answer(q: string): string {
  const s = q.toLowerCase();
  if (s.includes("prix") || s.includes("tarif") || s.includes("cout") || s.includes("coût")) {
    return `Nos chambres : ${rooms.map((r) => `${r.name} ${r.price.toLocaleString("fr-FR")} FCFA / nuit`).join(", ")}. Le tout à partir de ${hotel.nightFrom.toLocaleString("fr-FR")} FCFA la nuit.`;
  }
  if (s.includes("chambre")) {
    return `Nous avons 3 catégories : ${rooms.map((r) => r.name).join(", ")}. Voulez-vous voir les détails sur la page Chambres ?`;
  }
  if (s.includes("restaurant") || s.includes("manger") || s.includes("buffet")) {
    return `Notre restaurant propose ${restaurant.specialties.join(", ")}. Buffet en service libre à ${restaurant.buffetPrice.toLocaleString("fr-FR")} FCFA, repas en famille dès ${restaurant.familyFrom.toLocaleString("fr-FR")} FCFA, livraison possible.`;
  }
  if (s.includes("adresse") || s.includes("ou êtes") || s.includes("situ")) {
    return `Nous sommes ${hotel.address}.`;
  }
  if (s.includes("horaire") || s.includes("ouvert") || s.includes("heure")) {
    return `L'hôtel est ouvert ${hotel.openingHours}. Check-in : ${hotel.checkIn}, départ : ${hotel.checkOut}.`;
  }
  if (s.includes("réserv") || s.includes("reserv")) {
    return `Pour réserver, remplissez le formulaire sur la page Réservation, ou appelez le ${hotel.phone}.`;
  }
  if (s.includes("événement") || s.includes("evenement") || s.includes("dimanche") || s.includes("soirée") || s.includes("soiree")) {
    return `Le Dimanche des Vétérans, tous les dimanches dès 19h, avec nos DJs. Le Lounge Prestige accueille aussi vos anniversaires et soirées.`;
  }
  if (s.includes("bonjour") || s.includes("salut") || s.includes("hello")) {
    return `Bonjour et bienvenue au ${hotel.name} ! Posez-moi une question sur nos chambres, nos prix, le restaurant ou la réservation.`;
  }
  return `Je n'ai pas la réponse à ça, mais un conseiller vous répondra. Vous pouvez aussi appeler la réception au ${hotel.phone}.`;
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    { from: "bot", text: `Bonjour ! Je suis l'assistant du ${hotel.name}. Comment puis-je vous aider ?` },
  ]);

  function send(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setMessages((m) => [...m, { from: "user", text }, { from: "bot", text: answer(text) }]);
    setInput("");
  }

  return (
    <div className="fixed bottom-5 left-5 z-50">
      {open && (
        <div className="w-80 max-w-[calc(100vw-2.5rem)] bg-white border rounded-lg shadow-xl mb-3 overflow-hidden">
          <div className="bg-stone-900 text-white px-4 py-3 font-bold flex justify-between items-center">
            <span>Assistant {hotel.name}</span>
            <button onClick={() => setOpen(false)} aria-label="Fermer">✕</button>
          </div>
          <div className="h-64 overflow-y-auto p-3 space-y-2 text-sm">
            {messages.map((m, i) => (
              <p key={i} className={m.from === "bot" ? "bg-stone-100 rounded px-3 py-2" : "bg-amber-100 rounded px-3 py-2 text-right"}>
                {m.text}
              </p>
            ))}
          </div>
          <form onSubmit={send} className="flex border-t">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Votre question…"
              className="flex-1 px-3 py-2 outline-none"
            />
            <button type="submit" className="bg-amber-500 text-stone-900 font-bold px-4">→</button>
          </form>
          <p className="text-xs text-stone-500 px-3 py-2">
            Un conseiller prend le relais si besoin.{" "}
            <Link href="/reservation" className="underline text-amber-700">Réserver une chambre</Link>
          </p>
        </div>
      )}
      <button onClick={() => setOpen(!open)} className="bg-stone-900 text-white font-bold px-4 py-3 rounded-full shadow-lg">
        {open ? "Fermer" : "💬 Assistant"}
      </button>
    </div>
  );
}