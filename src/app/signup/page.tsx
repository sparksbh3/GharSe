import { SignupForm } from '@/components/auth/signup-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UtensilsCrossed } from 'lucide-react';
import Link from 'next/link';
import { Suspense } from 'react';

function SignupContent({ role }: { role?: string }) {
  const userRole = role === 'cook' ? 'cook' : 'eater';

  return (
     <div className="w-full max-w-md">
      <Card className="shadow-2xl">
        <CardHeader className="text-center">
          <Link href="/" className="inline-block mx-auto mb-4">
            <UtensilsCrossed className="h-12 w-12 text-primary" />
          </Link>
          <CardTitle className="text-3xl font-headline">Create your Account</CardTitle>
          <CardDescription>
            Sign up as a <span className="font-semibold text-primary">{userRole}</span> to join the community.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SignupForm role={userRole} />
        </CardContent>
      </Card>
      <p className="text-center text-sm text-muted-foreground mt-6">
        Already have an account?{' '}
        <Link href="/login" className="text-primary hover:underline font-medium">
          Log In
        </Link>
      </p>
    </div>
  )
}

export default function SignupPage({ searchParams }: { searchParams: { role?: string } }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary p-4">
      <Suspense fallback={<div>Loading...</div>}>
        <SignupContent role={searchParams.role} />
      </Suspense>
    </div>
  );
}
