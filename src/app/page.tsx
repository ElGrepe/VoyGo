
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-4">Welcome to your App</h1>
      <p className="text-lg text-muted-foreground mb-8">
        The project has been reset to a clean state. We can now rebuild from here.
      </p>
      <Button>Get Started</Button>
    </main>
  );
}
