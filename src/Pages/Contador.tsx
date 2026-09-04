import { TopNav } from "../componentes/TopNav";
import { useState } from "react";
export default function Contador() {
  const [numero, setNumero] = useState(0);
  return (
    <>
    <TopNav></TopNav>
      <main className="bg-green-300 w-screen h-[92vh] flex flex-col items-center justify-center">
        <div className="border rounded-2xl p-10 bg-sky-300">
          <h1 className="text-red-600 text-2xl font-bold">Contador</h1>
          <h2 className="text-xl font-semibold">{numero}</h2>
          <button
            onClick={() => setNumero(numero + 1)}
            className="border bg-gray-100 rounded-lg p-1 hover:bg-amber-200 transition-all duration-200 hover:scale-105 active:bg-amber-300 active:scale-95"
          >
            Sumar 1
          </button>
          <button
            onClick={() => setNumero(numero - 1)}
            className="border bg-gray-100 rounded-lg p-1 m-2 hover:bg-amber-200 transition-all duration-200 hover:scale-105 active:bg-amber-300 active:scale-95"
          >
            Restar 1
          </button>
          <button
            onClick={() => setNumero(0)}
            className="border bg-gray-100 rounded-lg p-1 hover:bg-amber-200 transition-all duration-200 hover:scale-105 active:bg-amber-300 active:scale-95"
          >
            Reiniciar
          </button>
        </div>
      </main>
    </>
  );
}
