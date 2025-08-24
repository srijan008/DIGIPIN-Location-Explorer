import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-4 mt-6 text-center text-sm rounded">
      <p>© {new Date().getFullYear()} DIGIPIN Location Explorer</p>
      <p>
        This project is developed under the guidance of{" "}
        <strong>Prof. A.K. Swamy</strong>, Dept. of Civil Engineering, IIT Delhi
      </p>
      <p>
        <a
          href="http://web.iitd.ac.in/~akswamy"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline"
        >
          http://web.iitd.ac.in/~akswamy
        </a>
      </p>
    </footer>
  );
}
