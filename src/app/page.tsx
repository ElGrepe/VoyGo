import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold mb-4">VoyAI: Personalized AI Travel Agent</h1>
      <p className="max-w-md text-lg text-muted-foreground mb-8">
        El proyecto ha sido reiniciado. Haz clic en el botón para empezar.
      </p>
      <Button>Get Started</Button>
    </main>
  );
}