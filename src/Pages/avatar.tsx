import { TopNav } from "../componentes/TopNav";
export default function Avatar() {
  return (
    <>
      <TopNav></TopNav>
      <header className="w-screen h-[15vh] flex justify-evenly items-center  bg-blue-300">
        <img
          src="/foto.jpg"
          alt="fotoperfil"
          className="h-full rounded-full aspect-square"
        />
        <h1 className="font-bold text-2xl">Joaquin Schopflocher</h1>
        <h2 className="font-semibold text-xl">4TB 2026</h2>
        <h2 className="font-semibold text-xl">
          Estudiante en la escuela Ort Argentina, sede Belgrano
        </h2>
      </header>
      <main className="bg-blue-200 w-screen h-[77vh] flex flex-col items-center justify-base">
        <div className="rounded-3xl border-dashed border w-50/100 h-50 mt-20 flex items-center p-10 bg-blue-300">
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum fugiat
            aliquam debitis magni, atque voluptate maxime eius iusto aliquid
            fugit qui non nobis dolore dolorem laudantium totam laborum ab quo.
          </p>
        </div>
      </main>
    </>
  );
}
