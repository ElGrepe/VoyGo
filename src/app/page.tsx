import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold mb-4">VoyAI: Personalized AI Travel Agent</h1>
      <p className="max-w-md text-lg text-muted-foreground mb-8">
        The project has been reset to a clean slate. Click the button to get started.
      </p>
      <Button>Get Started</Button>
    </main>
  );
}
