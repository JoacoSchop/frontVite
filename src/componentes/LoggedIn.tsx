interface LoggedInProps {
  name: string;
  handleLogout: () => void;
}

export function LoggedIn({ name, handleLogout }: LoggedInProps) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <h2 className="text-2xl font-bold">¡Bienvenido, {name}! </h2>
      <p className="text-gray-700">Has iniciado sesión correctamente.</p>
      <button
        onClick={handleLogout}
        className="border bg-gray-100 rounded-lg p-2 font-medium hover:bg-amber-200 transition-all duration-200 hover:scale-105 active:bg-amber-300 active:scale-95"
      >
        Cerrar Sesión
      </button>
    </div>
  );
}

export default LoggedIn;
