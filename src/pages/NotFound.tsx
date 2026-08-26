import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

export function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[hsl(var(--surface-light))] px-6 text-center">
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--primary))]">404</p>
      <h1 className="mt-3 text-[2.2rem] font-extrabold tracking-[-0.02em] text-[hsl(var(--surface-dark))]">
        Page not found
      </h1>
      <p className="mt-3 max-w-sm text-[0.9rem] font-light text-[hsl(var(--muted-foreground))]">
        The page you're looking for doesn't exist or may have moved.
      </p>
      <div className="mt-8">
        <Button variant="primary" asChild>
          <Link to="/">Back to Home</Link>
        </Button>
      </div>
    </div>
  );
}
