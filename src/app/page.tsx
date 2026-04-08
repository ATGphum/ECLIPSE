'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { EntryScreen } from '@/components/entry/EntryScreen';
import { isOnboarded } from '@/lib/storage';

export default function Home() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (isOnboarded()) {
      router.replace('/universe');
    } else {
      setChecking(false);
    }
  }, [router]);

  if (checking) {
    return <div className="fixed inset-0 bg-void" />;
  }

  return <EntryScreen />;
}
