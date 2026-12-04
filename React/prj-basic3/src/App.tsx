import FormBasico from "./components/FormBasico";
import Login from "./components/Login";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Ejemplo del uso de Formularios en React
          </h1>
          <p className="mt-3 text-base text-slate-500">
            Dos ejemplos prácticos: un formulario básico y un login con{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-indigo-600">
              useActionState
            </code>
          </p>
        </header>

        <main className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <FormBasico />
          <Login />
        </main>

        <footer className="mt-12 text-center text-sm text-slate-400">
          Curso DWEC · React + Vite + Tailwind CSS v4
        </footer>
      </div>
    </div>
  );
}

export default App;
