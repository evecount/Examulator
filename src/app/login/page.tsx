
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/firebase';
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  PhoneAuthProvider,
  signInWithCredential,
  linkWithCredential,
} from 'firebase/auth';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';

type Step = 'login' | 'verify-phone' | 'enter-code';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<Step>('login');
  const [confirmationResult, setConfirmationResult] =
    useState<any>(null);

  const router = useRouter();
  const auth = useAuth();
  const [user] = useAuthState(auth!);

  useEffect(() => {
    if (!auth) return;
    window.recaptchaVerifier = new RecaptchaVerifier(
      auth,
      'recaptcha-container',
      {
        size: 'invisible',
      }
    );
  }, [auth]);

  const handleEmailLogin = async () => {
    if (!auth) return;
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setStep('verify-phone');
    } catch (e: any) {
      setError(e.message);
    }
  };

  const handleGoogleSignIn = async () => {
    if (!auth) return;
    setError(null);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      setStep('verify-phone');
    } catch (e: any) {
      setError(e.message);
    }
  };

  const handleSendVerificationCode = async () => {
    if (!auth || !user) return;
    setError(null);
    try {
      const verifier = window.recaptchaVerifier;
      const result = await signInWithPhoneNumber(auth, phoneNumber, verifier);
      setConfirmationResult(result);
      setStep('enter-code');
    } catch (e: any) {
      setError(e.message);
    }
  };

  const handleVerifyCode = async () => {
    if (!auth || !user || !confirmationResult) return;
    setError(null);
    try {
      const credential = PhoneAuthProvider.credential(
        confirmationResult.verificationId,
        verificationCode
      );
      // Check if user is anonymous, if so link, otherwise sign in
      if (user.isAnonymous) {
        await linkWithCredential(user, credential);
      } else {
        await signInWithCredential(auth, credential);
      }
      router.push('/');
    } catch (e: any) {
      setError(e.message);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 'login':
        return (
          <>
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-2xl">
                Welcome Back
              </CardTitle>
              <CardDescription>
                Enter your credentials to access your account.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button className="w-full" onClick={handleEmailLogin}>
                Sign In
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={handleGoogleSignIn}
              >
                Sign In with Google
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                Don't have an account?{' '}
                <Link
                  href="/signup"
                  className="underline underline-offset-4 hover:text-primary"
                >
                  Sign up
                </Link>
              </p>
            </CardFooter>
          </>
        );
      case 'verify-phone':
        return (
          <>
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-2xl">
                Verify Your Phone
              </CardTitle>
              <CardDescription>
                Please enter your phone number to receive a verification code.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+16505551234"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  required
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" onClick={handleSendVerificationCode}>
                Send Code
              </Button>
            </CardFooter>
          </>
        );
      case 'enter-code':
        return (
          <>
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-2xl">
                Enter Verification Code
              </CardTitle>
              <CardDescription>
                A code has been sent to {phoneNumber}.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="code">Verification Code</Label>
                <Input
                  id="code"
                  type="text"
                  placeholder="123456"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  required
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full" onClick={handleVerifyCode}>
                Verify & Sign In
              </Button>
            </CardFooter>
          </>
        );
    }
  };

  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
      <Card className="w-full max-w-sm">
        {renderStep()}
        {error && (
          <p className="p-4 text-sm text-center text-destructive">{error}</p>
        )}
      </Card>
      <div id="recaptcha-container"></div>
    </main>
  );
}
