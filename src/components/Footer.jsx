import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white text-center py-6 mt-12">
      <p>
        © {new Date().getFullYear()} Raquel Irene Andrés GonzaleZ. Todos los
        derechos reservados.
      </p>
    </footer>
  );
}

