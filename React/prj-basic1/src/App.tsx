import './App.css';
import Header from './components/Header';
import MovieList from './components/movieList';
import { movies } from './data/movies';
/*
* Solo puede haber un padre
* class se escribe como className
* las {} meten una expresion de TypeScript dentro del JSX
* Todas las etiquetas de cierran
* Los componentes siempre van en mayuscula <Header /> no puede ir asi <header />
* Todos los atributos de loos componentes van en camelCase : onClick, htmlFor, tabIndex
*  */
// tsx --> la x es porque en react usamos jsx que no es lo mismo que javascript
//let nombre = "Julia GT";
function App() {
  return (
    <div className='min-h-screen bg-slate-50'>
      <Header title="Cartelera de peliculas DAW" subtitle='Pelis de la semana' />
      <main className='min-h-screen bg-slate-50'>
        <MovieList movies={movies} />
      </main>
    </div>

  );
}
export default App;
