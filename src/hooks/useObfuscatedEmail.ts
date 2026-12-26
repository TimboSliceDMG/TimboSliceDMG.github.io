import { useEffect, useState } from 'react';

interface ObfuscatedEmailState {
  email: string | null;
  mailto: string;
}

export function useObfuscatedEmail(): ObfuscatedEmailState {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const address = ['TimboMakes', 'proton.me'].join('@');
    setEmail(address);
  }, []);

  return {
    email,
    mailto: email ? `mailto:${email}` : '#contact-fallback',
  };
}
