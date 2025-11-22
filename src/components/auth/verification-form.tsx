'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { MailCheck, Phone, Shield } from 'lucide-react';
import { Separator } from '../ui/separator';

const formSchema = z.object({
  emailOtp: z.string().length(6, { message: 'OTP must be 6 digits.' }),
  phoneOtp: z.string().length(6, { message: 'OTP must be 6 digits.' }),
  aadharNumber: z.string().regex(/^\d{12}$/, { message: 'Aadhar number must be 12 digits.' }),
});

export function VerificationForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [isPhoneVerified, setIsPhoneVerified] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      emailOtp: '',
      phoneOtp: '',
      aadharNumber: '',
    },
  });

  const handleVerifyEmail = () => {
    // Simulate API call
    if (form.getValues('emailOtp') === '123456') {
      setIsEmailVerified(true);
      toast({ title: 'Email Verified!', variant: 'default' });
    } else {
      toast({ title: 'Invalid OTP', description: 'Please check your email and try again.', variant: 'destructive' });
    }
  };
  
  const handleVerifyPhone = () => {
    // Simulate API call
    if (form.getValues('phoneOtp') === '654321') {
      setIsPhoneVerified(true);
      toast({ title: 'Phone Verified!', variant: 'default' });
    } else {
      toast({ title: 'Invalid OTP', description: 'Please check your phone and try again.', variant: 'destructive' });
    }
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    // Simulate API call for Aadhar
    toast({
      title: 'Verification Complete!',
      description: 'Welcome to Gharse! Redirecting you to the cook dashboard.',
    });
    router.push('/dashboard');
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {/* Email Verification */}
        <div className="space-y-4">
           <div className="flex items-center gap-3">
              <MailCheck className={`h-6 w-6 ${isEmailVerified ? 'text-green-500' : 'text-muted-foreground'}`} />
              <h3 className="text-lg font-semibold">Email Verification</h3>
           </div>
           <Alert>
             <AlertDescription>
                An OTP has been sent to your registered email address.
             </AlertDescription>
           </Alert>
           <FormField
            control={form.control}
            name="emailOtp"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email OTP</FormLabel>
                <div className="flex gap-2">
                  <FormControl>
                    <Input placeholder="123456" {...field} disabled={isEmailVerified} />
                  </FormControl>
                  <Button type="button" variant="secondary" onClick={handleVerifyEmail} disabled={isEmailVerified}>
                    Verify
                  </Button>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Separator />
        
        {/* Phone Verification */}
        <div className={`space-y-4 ${!isEmailVerified ? 'opacity-50' : ''}`}>
           <div className="flex items-center gap-3">
              <Phone className={`h-6 w-6 ${isPhoneVerified ? 'text-green-500' : 'text-muted-foreground'}`} />
              <h3 className="text-lg font-semibold">Phone Verification</h3>
           </div>
           <Alert>
             <AlertDescription>
                An OTP has been sent to your registered phone number.
             </AlertDescription>
           </Alert>
           <FormField
            control={form.control}
            name="phoneOtp"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone OTP</FormLabel>
                <div className="flex gap-2">
                  <FormControl>
                    <Input placeholder="654321" {...field} disabled={!isEmailVerified || isPhoneVerified} />
                  </FormControl>
                  <Button type="button" variant="secondary" onClick={handleVerifyPhone} disabled={!isEmailVerified || isPhoneVerified}>
                    Verify
                  </Button>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Separator />

        {/* Aadhar Verification */}
        <div className={`space-y-4 ${!isPhoneVerified ? 'opacity-50' : ''}`}>
           <div className="flex items-center gap-3">
              <Shield className="h-6 w-6 text-muted-foreground" />
              <h3 className="text-lg font-semibold">Aadhar Verification</h3>
           </div>
           <FormField
            control={form.control}
            name="aadharNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Aadhar Number</FormLabel>
                <FormControl>
                  <Input placeholder="XXXXXXXXXXXX" {...field} disabled={!isPhoneVerified} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={!isEmailVerified || !isPhoneVerified}>
          Complete Verification
        </Button>
      </form>
    </Form>
  );
}
