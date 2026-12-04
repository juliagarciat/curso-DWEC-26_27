function FormBasico() {
  function mostrarTexto(datos: FormData): void {
    // 1.- declaro una variable por cada elemento que quiero extraer del formulario
    const texto = datos.get("texto");
    // 2.- Validamos los datos porque todo lo que ponagmaos en un input es texto..
    /*if (typeof texto === "string") {
      console.log(texto);
    }
    if (texto === "") {
      console.log("Hola mundo");
    }*/
    typeof texto === "string" && texto !== ""
      ? console.log(texto)
      : console.log("Hola mundo");
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Formulario básico</h2>
        <p className="mt-1 text-sm text-slate-500">
          Envía el texto a la consola del navegador.
        </p>
      </div>

      <form action={mostrarTexto} className="space-y-5">
        <div>
          <label htmlFor="texto" className="mb-1.5 block text-sm font-medium text-slate-700">
            Texto de prueba
          </label>
          <input
            type="text"
            name="texto"
            id="texto"
            aria-label="texto"
            placeholder="Escribe algo…"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:ring-offset-2 active:bg-indigo-700"
        >
          Enviar información a la consola
        </button>

        <p></p>
      </form>

      <div className="mt-6 rounded-lg bg-slate-50 p-4 text-xs leading-relaxed text-slate-500">
        Abre la consola del navegador para ver el resultado. Si el campo está vacío se imprime{" "}
        <code className="font-mono text-indigo-600">Hola mundo</code>.
      </div>
    </section>
  );
}

export default FormBasico;
