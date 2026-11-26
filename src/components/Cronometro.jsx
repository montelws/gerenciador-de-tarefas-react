import { useState, useEffect } from "react";

function Cronometro() {
  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setSegundos((anterior) => anterior + 1);
    }, 1000);

    return () => {
      clearInterval(intervalo);
    };
  }, []);

  const minutos = Math.floor(segundos / 60);
  const segundosRestantes = segundos % 60;

  return (
    <p>
      Tempo na página: {minutos}m{" "}
      {segundosRestantes.toString().padStart(2, "0")}s
    </p>
  );
}

export default Cronometro;