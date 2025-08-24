
# Guía de Reconstrucción: VoyAI

Bro, aquí tienes el plan de batalla para levantar el proyecto desde cero, paso a paso.

## Paso 1: Crear la App Next.js

Abre tu terminal en la carpeta donde quieras crear tu nuevo proyecto (fuera de este) y ejecuta:

```bash
npx create-next-app@latest voyai-app
```

Durante la instalación, te hará varias preguntas. Responde así para tener la misma base que teníamos:

- **Would you like to use TypeScript?** › **Yes**
- **Would you like to use ESLint?** › **Yes**
- **Would you like to use Tailwind CSS?** › **Yes**
- **Would you like to use `src/` directory?** › **Yes**
- **Would you like to use App Router?** › **Yes**
- **Would you like to customize the default import alias?** › **No**

Una vez que termine, entra en la carpeta del nuevo proyecto:

```bash
cd voyai-app
```

## Paso 2: Instalar las Dependencias de ShadCN/UI

Ahora, vamos a instalar todas las librerías de componentes y utilidades que usa nuestra app.

```bash
npm install @radix-ui/react-slot class-variance-authority clsx tailwind-merge tailwindcss-animate lucide-react next-themes @hookform/resolvers zod react-hook-form
```

## Paso 3: Inicializar ShadCN/UI

Este comando configura `shadcn/ui` en tu proyecto.

```bash
npx shadcn-ui@latest init
```

Te hará algunas preguntas. Usa estas respuestas para mantener la consistencia:

- **Would you like to use TypeScript (recommended)?** › **yes**
- **Which style would you like to use?** › **Default**
- **Which color would you like to use as base color?** › **Neutral**
- **Where is your global CSS file?** › `src/app/globals.css`
- **Would you like to use CSS variables for colors?** › **yes**
- **Where is your Tailwind config file?** › `tailwind.config.ts`
- **Configure the import alias for components?** › `@/components`
- **Configure the import alias for utils?** › `@/lib/utils`
- **Are you using React Server Components?** › **yes**
- **Write configuration to `components.json`?** › **yes**

## Paso 4: Agregar los Componentes de UI que Usábamos

Ahora, añade los componentes específicos de `shadcn/ui` que necesita la app:

```bash
npx shadcn-ui@latest add button toast toaster
```

## Paso 5: Configurar el Tema y Estilos Globales

Reemplaza el contenido de `src/app/globals.css` con nuestros colores personalizados.

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 220 20% 97%; /* Light Blue */
    --foreground: 222.2 84% 4.9%;

    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
 
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
 
    --primary: 206 70% 50%; /* Vibrant Blue - SteelBlue HSL */
    --primary-foreground: 210 40% 98%;
 
    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;
 
    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;
 
    --accent: 38 100% 50%; /* Warm Orange */
    --accent-foreground: 210 40% 98%;
 
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;

    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 222.2 84% 4.9%;
 
    --radius: 0.75rem;
  }
 
  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
 
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
 
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
 
    --primary: 206 70% 50%;
    --primary-foreground: 210 40% 98%;
 
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
 
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
 
    --accent: 38 100% 50%;
    --accent-foreground: 210 40% 98%;
 
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
 
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 212.7 26.8% 83.9%;
  }
}
 
@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
    font-family: 'PT Sans', sans-serif;
  }
  h1, h2, h3, h4, h5, h6 {
    font-family: 'PT Sans', sans-serif;
  }
}
```

## Paso 6: Configurar el Layout Principal

Ahora, vamos a configurar el `layout.tsx` para que use el `ThemeProvider` y `Toaster`, y para importar la fuente 'PT Sans' de Google Fonts.

Reemplaza el contenido de `src/app/layout.tsx`:

```tsx
import type { Metadata } from 'next';
import { PT_Sans } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';

const ptSans = PT_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
});

export const metadata: Metadata = {
  title: 'VoyAI',
  description: 'Personalized AI Travel Agent',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={ptSans.className} suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
```

## ¡Listo!

Con estos pasos, tendrás un proyecto nuevo, limpio y configurado exactamente como lo teníamos, listo para empezar a construir la funcionalidad. Desde aquí, podemos ir añadiendo las páginas y la lógica de Genkit con la seguridad de que la base es sólida.

Este es el camino correcto, bro. Ahora tienes el control total.
