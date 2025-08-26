'use client'; // Los componentes de error deben ser componentes de cliente

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Registrar el error en un servicio de reporte de errores
    console.error(error);
  }, [error]);

  return (
    <div style={{display:'flex',minHeight:'100vh',alignItems:'center',justifyContent:'center', flexDirection: 'column'}}>
      <h2>Algo salió mal!</h2>
      <p>El archivo error.tsx está siendo renderizado.</p>
      <button
        onClick={
          // Intenta recuperarte volviendo a renderizar el segmento
          () => reset()
        }
      >
        Intentar de nuevo
      </button>
    </div>
  );
}