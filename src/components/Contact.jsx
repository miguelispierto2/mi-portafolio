import React from "react";

export default function Contact() {
  return (
    <section id="contacto" className="bg-brand-50">
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center">Contacto</h2>
        <p className="text-center text-gray-600 mt-2">
          Escríbeme para encargos o colaboraciones.
        </p>
        <form 
          action="https://formspree.io/f/XXXXXXX" 
          method="POST" 
          className="max-w-xl mx-auto mt-8 space-y-4"
        >
          <input 
            type="text" 
            name="nombre" 
            placeholder="Tu nombre" 
            className="w-full p-3 border rounded-xl" 
            required 
          />
          <input 
            type="email" 
            name="email" 
            placeholder="Tu correo" 
            className="w-full p-3 border rounded-xl" 
            required 
          />
          <textarea 
            name="mensaje" 
            placeholder="Tu mensaje" 
            className="w-full p-3 border rounded-xl" 
            rows="5" 
            required
          ></textarea>
          <button 
            type="submit" 
            className="w-full bg-brand-600 text-white px-6 py-3 rounded-xl hover:bg-brand-700 transition"
          >
            Enviar
          </button>
        </form>
      </div>
    </section>
  );
}
