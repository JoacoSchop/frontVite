import { useState } from 'react'
export default function Contador() {
    const [numero, setNumero] = useState(0);
    return (
        <>
            <h1 className='text-red-600'>Contador</h1>
            <h2>{numero}</h2>
            <button onClick={() => setNumero( numero + 1)}>Sumar 1</button>
            <button onClick={() => setNumero( numero - 1)}>Restar 1</button>
            <button onClick={() => setNumero(0)}>Reiniciar</button>
        </>
    );
}