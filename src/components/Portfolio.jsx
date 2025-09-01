import React from "react";

const IMAGENES = [
  "imagenes/ejemplo1.jpg",
  "imagenes/ejemplo2.jpg",
  "imagenes/ejemplo3.jpg",
  "imagenes/ejemplo4.jpg",
  "imagenes/ejemplo5.jpg",
  "imagenes/ejemplo6.jpg",
]

export default function Portfolio(){
  return (
    <section id="portfolio" className="py-16 container mx-auto px-4">
      <h2 className="text-3xl font-bold text-center mb-10">Portafolio</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {IMAGENES.map((src, i) => (
          <img key={i} src={src} alt={`Ilustración ${i+1}`} className="rounded-2xl shadow-md object-cover w-full h-64" />
        ))}
      </div>
    </section>
  )
}
