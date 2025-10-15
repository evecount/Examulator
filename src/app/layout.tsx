import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { initializeFirebase } from '@/firebase';
import AuthButton from '@/components/auth-button';

export const metadata: Metadata = {
  title: 'RES5 Mock Exam',
  description: 'Practice for your RES5 exam.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { firebaseApp, firestore, auth } = initializeFirebase();
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background min-h-full flex flex-col">
        <FirebaseClientProvider app={firebaseApp} auth={auth} firestore={firestore}>
          <div className="absolute top-4 right-4 z-50">
            <AuthButton />
          </div>
          {children}
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
