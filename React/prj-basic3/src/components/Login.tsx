import { useActionState } from "react";

// react llama a esta funcion cuando envias el formulario
// cuando auna variable le colocamos delante _ queremos ejemplificar que no la necesitamos o que no la vamos a usar
function comprobarLogin(_mensajeAnterior: string, datos: FormData): string {
  const usuario = datos.get("usuario");
  const clave = datos.get("clave");

  // usamos credenciales fictias de prueba
  if (usuario === "root" && clave === "1234") {
    return "Bienvenid@ root";
  }

  return "Usuario o contraseña incorrectos";
}

function Login() {
  // function enviar(data: FormData): void {
  //   // const user = data.get("usuario");
  //   // const password = data.get("clave");
  // }
  // useActionState es un Hook que permite obtenere los elementos del formulario y guardarlos en variables
  // - mensaje       --> contiene el texto que devolvio funcion_a_ejecutar
  // - enviar        --> es la funcion que conectamos al formulario
  // - valor_inicial --> es el mensaje inicial antes del primer intento
  // const [ mensaje, enviar ] = useActionState(funcion_a_ejecutar, valor_inicial)

  const [mensaje, enviar] = useActionState(comprobarLogin, "");

  const esExito = mensaje.startsWith("Bienvenid");

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Login</h2>
        <p className="mt-1 text-sm text-slate-500">
          Prueba con{" "}
          <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-indigo-600">
            root
          </code>{" "}
          /{" "}
          <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs text-indigo-600">
            1234
          </code>
        </p>
      </div>

      <form action={enviar} className="space-y-5">
        <div>
          <label
            htmlFor="usuario"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Usuario
          </label>
          <input
            type="text"
            name="usuario"
            id="usuario"
            required
            autoComplete="username"
            placeholder="root"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
          />
        </div>

        <div>
          <label
            htmlFor="clave"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Password
          </label>
          <input
            type="password"
            name="clave"
            id="clave"
            required
            autoComplete="current-password"
            placeholder="••••••"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
          />
        </div>

        {/* Al pulsar entrar automaticamente se ejecuta la accion de enviar */}
        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:ring-offset-2 active:bg-indigo-700"
        >
          Entrar
        </button>

        {mensaje !== "" && (
          <p
            aria-live="polite"
            className={`rounded-lg px-4 py-3 text-center text-sm font-medium ${esExito ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" : "bg-red-50 text-red-700 ring-1 ring-red-200"}`}
          >
            {mensaje}
          </p>
        )}
      </form>

      <div className="mt-6 rounded-lg bg-slate-50 p-4 text-xs leading-relaxed text-slate-500">
        El hook <code className="font-mono text-indigo">useActionState</code>{" "}
        conecta la función{" "}
        <code className="font-mono text-indigo">comprobarLogin</code> con el
        formulario y guarda el resultado en{" "}
        <code className="font-mono text-indigo">mensaje</code>.
      </div>
    </section>
  );
}

export default Login;
