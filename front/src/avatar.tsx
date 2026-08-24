import "./avatar.css";
export default function Avatar() {
    return (
        <>
         <header className="cajaArriba">
        <div className="cajaFoto">
          <img src="/foto.jpg" alt="fotoperfil" />
        </div>
        <h1>Joaquin Schopflocher</h1>
        <h2>4TB 2026</h2>
        <h2>Estudiante en la escuela Ort Argentina, sede Belgrano</h2>
      </header>
      <main>
        <div className="info">
          <div className="infoEntrada"></div>
          <div className="infoAtras">
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum
              fugiat aliquam debitis magni, atque voluptate maxime eius iusto
              aliquid fugit qui non nobis dolore dolorem laudantium totam
              laborum ab quo.
            </p>
          </div>
        </div>
      </main>
        </>
    );
}