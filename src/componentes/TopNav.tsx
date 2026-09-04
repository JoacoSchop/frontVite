import { useNavigate, useLocation } from "react-router-dom";
export function TopNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname.toLowerCase();
  const isHome = currentPath === "/";
  const is2 = currentPath.startsWith("/contador");
  const is3 = currentPath.startsWith("/renderizadocondicional");

  function ir1() {
    navigate("/");
  }

  function ir2() {
    navigate("/Contador");
  }

  function ir3() {
    navigate("/renderizadocondicional");
  }
  return (
    <>
      <header className="w-screen h-[8vh] border-dashed bg-green-100 flex justify-center items-center gap-4">
        <div
          className={`h-90/100 aspect-2/1 flex justify-center items center border p-2 hover:bg-red-200 cursor-pointer  ${
            isHome ? "bg-yellow-200" : "bg-white"
          }`}
          onClick={ir1}
        >
          1
        </div>
        <div
          className={`h-90/100 aspect-2/1 flex justify-center items center border p-2 hover:bg-red-200 cursor-pointer  ${
            is2 ? "bg-yellow-200" : "bg-white"
          }`}
          onClick={ir2}
        >
          2
        </div>
        <div
          className={`h-90/100 aspect-2/1 flex justify-center items center border p-2 hover:bg-red-200 cursor-pointer  ${
            is3 ? "bg-yellow-200" : "bg-white"
          }`}
          onClick={ir3}
        >
          3
        </div>
      </header>
    </>
  );
}
