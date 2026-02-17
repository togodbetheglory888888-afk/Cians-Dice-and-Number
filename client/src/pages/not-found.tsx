import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50">
      <Card className="w-full max-w-md mx-4 shadow-xl border-slate-200">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <h1 className="text-2xl font-bold text-slate-900">404 Page Not Found</h1>
          </div>

          <p className="mt-4 text-sm text-slate-600">
            Did you get lost in the numbers? Let's get you back to safety.
          </p>

          <div className="mt-8">
            <Link href="/" className="text-primary hover:underline font-medium">
              Return to Home
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
