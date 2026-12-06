import { hotel } from "@/data/hotel";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${hotel.whatsappDev}?text=${encodeURIComponent("Bonjour PADMA HOTEL, j'ai une question.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter l'hôtel sur WhatsApp"
      className="fixed bottom-5 right-5 z-50 bg-green-600 text-white font-bold px-4 py-3 rounded-full shadow-lg"
    >
      💬 WhatsApp
    </a>
  );
}