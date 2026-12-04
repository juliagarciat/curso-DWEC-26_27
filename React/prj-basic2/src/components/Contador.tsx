import { useState } from "react";

type ContadorProps = {
  room: string;
  capacity: number;
};


function Contador({ room, capacity }: ContadorProps) {
  const [people, setPeople] = useState(0);
  return (
    <section className="p-6">
      <h2 className="text-6xl"> Contador de opciones</h2>
      <p></p>
      <div>
        <button
          type="button"
          onClick={() => {
            setPeople(people + 1);
          }
        className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-900"
        >
          Entra
        </button>
      </div>
    </section>

  );
}

export default function Contador;
