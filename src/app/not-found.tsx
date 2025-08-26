export default function NotFound() {
  return (
    <div style={{display:'flex',minHeight:'100vh',alignItems:'center',justifyContent:'center', flexDirection: 'column'}}>
      <h1>404 - Página No Encontrada</h1>
      <p>El archivo not-found.tsx está siendo renderizado. Esto significa que Next.js no pudo encontrar la página para la ruta solicitada.</p>
    </div>
  );
}