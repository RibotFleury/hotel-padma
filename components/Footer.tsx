import { hotel } from "@/data/hotel";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-6 md:grid-cols-3">
        <div>
          <p className="text-white font-bold text-lg">{hotel.name}</p>
          <p>{hotel.tagline}</p>
          <p>{hotel.address}</p>
        </div>
        <div>
          <p className="text-white font-bold">Contact</p>
          <p>Tél : {hotel.phone}</p>
          <p>{hotel.openingHours}</p>
          <p>Check-in : {hotel.checkIn} - Départ : {hotel.checkOut}</p>
        </div>
        <div>
          <p className="text-white font-bold">Réserver</p>
          <p>Par le site, par WhatsApp ou par téléphone.</p>
        </div>
      </div>
      <p className="text-center text-sm pb-6">
  © 2026 PADMA HOTEL - Douala - Site développé par{" "}
  <a href="https://www.evolvedcanada.ca" target="_blank" rel="noopener noreferrer" className="text-amber-400 underline">
    EvolveD Canada
  </a>
</p>
    </footer>
  );
}