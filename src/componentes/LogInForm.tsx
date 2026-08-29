interface LogInFormProps {
  name: string;
  password: string;
  setName: (name: string) => void;
  setPassword: (password: string) => void;
  onLogin: () => void;
}

export function LogInForm({
  name,
  password,
  setName,
  setPassword,
  onLogin,
}: LogInFormProps) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onLogin();
      }}
      className="flex flex-col gap-4"
    >
      <h2 className="text-2xl font-bold text-center">Iniciar Sesión</h2>
      
      <div className="flex flex-col gap-1">
        <label className="text-sm font-semibold">Usuario:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ingrese su usuario"
          className="border rounded p-2 bg-white text-black"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-semibold">Contraseña:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Ingrese su contraseña"
          className="border rounded p-2 bg-white text-black"
        />
      </div>

      <button
        type="submit"
        className="border bg-gray-100 rounded-lg p-2 font-medium hover:bg-amber-200 transition-all duration-200 hover:scale-105 active:bg-amber-300 active:scale-95"
      >
        Ingresar
      </button>
    </form>
  );
}

export default LogInForm;
