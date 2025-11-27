import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function PartnershipForm() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus("sending");

    try {
      await emailjs.sendForm(
        "service_adichad",        // Remplace par ton Service ID
        "template_zonssuy",     // Remplace par ton Template ID
        formRef.current,
        "FgR6SOvMuatuCogan"      // Ta clé publique (User ID)
      );
      setStatus("success");
      formRef.current.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <section
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{ backgroundImage: "url('public/part.jpg')" }} // Mets ton image dans /public
    >
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      <div className="relative container mx-auto px-4 max-w-lg bg-white shadow-lg rounded-lg p-6 md:p-8">
        <h2 className="text-2xl md:text-3xl font-bold text-[#001a5c] mb-4 text-center">
          Formulaire de Demande de Partenariat
        </h2>

        <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-left font-semibold text-gray-700 mb-1">Nom complet</label>
            <input
              type="text"
              name="name"
              placeholder="Votre nom"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#001a5c]"
              required
            />
          </div>

          <div>
            <label className="block text-left font-semibold text-gray-700 mb-1">Organisation / Institution</label>
            <input
              type="text"
              name="organization"
              placeholder="Nom de votre organisation"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#001a5c]"
              required
            />
          </div>

          <div>
            <label className="block text-left font-semibold text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Votre adresse email"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#001a5c]"
              required
            />
          </div>

          <div>
            <label className="block text-left font-semibold text-gray-700 mb-1">Message</label>
            <textarea
              name="message"
              rows={4}
              placeholder="Expliquez votre projet ou proposition de partenariat"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#001a5c]"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full bg-[#f9a825] text-white px-6 py-2 rounded-full hover:bg-[#e69500] transition-colors font-semibold disabled:opacity-60"
          >
            {status === "sending" ? "Envoi en cours..." : "Envoyer la demande"}
          </button>

          {status === "success" && (
            <p className="mt-3 text-green-700 text-center font-semibold">
              ✅ Merci ! Votre demande a été envoyée avec succès.
            </p>
          )}
          {status === "error" && (
            <p className="mt-3 text-red-700 text-center font-semibold">
              ❌ Une erreur est survenue. Veuillez réessayer plus tard.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
