import { useState } from "react";

function App() {
  // Tarea 1: Array de frutas
  const frutas = ["Manzana", "Banana", "Pera", "Uva"];

  // Tarea 2: Array de números
  const numeros = [1, 2, 3, 4, 5];

  // Tareas 3 a 6: Array de estudiantes en estado
  const [estudiantes] = useState([
    { id: 1, nombre: "Ana", curso: "React", nota: 9 },
    { id: 2, nombre: "Luis", curso: "Angular", nota: 8 },
    { id: 3, nombre: "Maria", curso: "HTML", nota: 7 },
    { id: 4, nombre: "Carlos", curso: "React", nota: 10 },
  ]);

  return (
    <div style={{ padding: "1.5rem", fontFamily: "sans-serif" }}>
      <h1>Lista de Estudiantes con map()</h1>

      {/* Tarea 1: Mapeo de array simple (frutas) */}
      <section style={{ marginTop: "1.5rem" }}>
        <h2>Tarea 1: Frutas</h2>

        <p>
          Array original de frutas: <code>{JSON.stringify(frutas)}</code>
        </p>

        <ul>
          {frutas.map((fruta, index) => (
            <li key={index}>{fruta}</li>
          ))}
        </ul>
      </section>

      {/* Tarea 2: Transformación de datos (números × 2) */}
      <section style={{ marginTop: "1.5rem" }}>
        <h2>Tarea 2: Números × 2</h2>

        <p>
          Array original de números: <code>{JSON.stringify(numeros)}</code>
        </p>

        <ul>
          {numeros.map((num) => (
            <li key={num}>
              {num} × 2 = {num * 2}
            </li>
          ))}
        </ul>
      </section>

      {/* Tarea 3: Array de objetos (estudiantes) */}
      <section style={{ marginTop: "1.5rem" }}>
        <h2>Tarea 3: Estudiantes (array de objetos)</h2>

        <ul>
          {estudiantes.map((estudiante) => (
            <li key={estudiante.id}>
              <strong>{estudiante.nombre}</strong> - Curso: {estudiante.curso} - Nota:{" "}
              {estudiante.nota}
            </li>
          ))}
        </ul>
      </section>

      {/* Tarea 4: Renderizado condicional */}
      <section style={{ marginTop: "1.5rem" }}>
        <h2>Tarea 4: Renderizado condicional</h2>

        <p>
           Nota ≥ 9 → Excelente <br />
           Nota &lt; 7 → A mejorar
        </p>

        <ul>
          {estudiantes.map((estudiante) => (
            <li key={estudiante.id}>
              <strong>{estudiante.nombre}</strong> - {estudiante.curso}
              {estudiante.nota >= 9 && <span>  Excelente</span>}
              {estudiante.nota < 7 && <span>  A mejorar</span>}
            </li>
          ))}
        </ul>
      </section>

      {/* Tarea 5: Tarjetas (divs) */}
      <section style={{ marginTop: "1.5rem" }}>
        <h2>Tarea 5: Tarjetas de estudiantes</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "1rem",
          }}
        >
          {estudiantes.map((estudiante) => (
            <div
              key={estudiante.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "0.75rem 1rem",
                boxShadow: "0 2px 4px rgba(0,0,0,0.08)",
              }}
            >
              <h4 style={{ margin: "0 0 0.5rem" }}>{estudiante.nombre}</h4>
              <p style={{ margin: "0.25rem 0" }}>
                <strong>Curso:</strong> {estudiante.curso}
              </p>
              <p style={{ margin: "0.25rem 0" }}>
                <strong>Nota:</strong> {estudiante.nota}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tarea 6: filter() + map() (solo React) */}
      <section style={{ marginTop: "1.5rem" }}>
        <h2>Tarea 6: Estudiantes de React (filter + map)</h2>

        <ul>
          {estudiantes
            .filter((estudiante) => estudiante.curso === "React")
            .map((estudiante) => (
              <li key={estudiante.id}>
                <strong>{estudiante.nombre}</strong> - Nota: {estudiante.nota}
              </li>
            ))}
        </ul>
      </section>
    </div>
  );
}

export default App;
