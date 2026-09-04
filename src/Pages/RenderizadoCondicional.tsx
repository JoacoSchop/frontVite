import { useState } from "react";
import { TopNav } from "../componentes/TopNav";
import { LogInForm } from "../componentes/LogInForm";
import { LoggedIn } from "../componentes/LoggedIn";

export default function RenderizadoCondicional() {
  const [isLogged, setIsLogged] = useState(false);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    setIsLogged(name.trim() !== "" && password.trim() !== "");
  };
  const handleLogout = () => {
    setName("");
    setPassword("");
    setIsLogged(false);
  };

  return (
    <>
      <TopNav />
      <main className="bg-blue-200 w-screen h-[92vh] flex flex-col items-center justify-center">
        <div className="border rounded-2xl p-10 bg-sky-300 w-80 sm:w-96 shadow-md">
          {isLogged ? (
            <LoggedIn name={name} handleLogout={handleLogout} />
          ) : (
            <LogInForm
              name={name}
              password={password}
              setName={setName}
              setPassword={setPassword}
              onLogin={handleLogin}
            />
          )}
        </div>
      </main>
    </>
  );
}
