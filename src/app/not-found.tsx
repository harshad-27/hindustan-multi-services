import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="font-heading font-bold text-8xl text-forest/10 mb-4">404</p>
        <h1 className="font-heading font-bold text-2xl text-charcoal mb-3">
          Page Not Found
        </h1>
        <p className="text-muted mb-8">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild>
            <Link href="/">Go Home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/products">View Products</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
