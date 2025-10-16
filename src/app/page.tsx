
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Eye, EyeOff } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/layout/logo';
import { SplashScreen } from '@/components/layout/splash-screen';
import { AnimatePresence } from 'framer-motion';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStatus, setPasswordStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'limpeza') {
      setPasswordStatus('success');
      try {
        sessionStorage.setItem('username', username);
        setIsLoggingIn(true); // Trigger the post-login splash screen
        // Delay navigation to show post-login splash screen
        setTimeout(() => {
          router.push('/home');
        }, 2000); // 2-second splash screen
      } catch (error) {
         toast({
            title: 'Erro de Login',
            description: 'Não foi possível salvar a sessão. Tente limpar os dados do seu navegador.',
            variant: 'destructive',
         });
         setIsLoggingIn(false);
      }
    } else {
      setPasswordStatus('error');
      setTimeout(() => setPasswordStatus('idle'), 500); // Reset after animation
      toast({
        title: 'Senha incorreta',
        description: 'Por favor, verifique a senha e tente novamente.',
        variant: 'destructive',
      });
    }
  };
  
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (passwordStatus !== 'idle') {
        setPasswordStatus('idle');
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4">
      <AnimatePresence>
        {isLoggingIn && <SplashScreen useBlueDrops />}
      </AnimatePresence>
      
      {!isLoggingIn && (
        <>
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://i.imgur.com/miykOnP.png"
                    alt="Mulher com pele limpa e natural"
                    fill
                    className="object-cover"
                    data-ai-hint="skincare woman"
                    priority
                />
                <div className="absolute inset-0 bg-black/60" />
            </div>
            <Card className="relative z-10 w-full max-w-xs overflow-hidden border-black/20 bg-transparent shadow-[0_0_15px_rgba(255,255,255,0.8)]">
                 <div className="absolute inset-0 z-0">
                    <Image
                        src="https://i.imgur.com/BBJe2YX.png"
                        alt="Fundo do card de login com elementos naturais"
                        fill
                        className="object-cover"
                        data-ai-hint="natural elements background"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                </div>
                 <div className="relative z-10 flex flex-col items-center p-4 text-primary-foreground">
                    <Logo width={100} height={100} className="mb-2" />
                    <CardHeader className="items-center text-center p-4">
                        <CardTitle className="text-primary-foreground">Bem-vindo ao DermaFlow</CardTitle>
                        <CardDescription className="text-primary-foreground/80">Acesse sua conta para continuar sua jornada.</CardDescription>
                    </CardHeader>
                    <CardContent className="w-full pt-0">
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div className="space-y-2">
                            <Label htmlFor="username">Nome de usuário</Label>
                            <Input
                                id="username"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                className="border-white/30 bg-background/20 text-primary-foreground placeholder:text-primary-foreground/60"
                            />
                            </div>
                            <div className="space-y-2">
                            <Label htmlFor="password">Senha</Label>
                            <div className="relative">
                                <Input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={handlePasswordChange}
                                required
                                className={cn('border-white/30 bg-background/20 text-primary-foreground placeholder:text-primary-foreground/60', {
                                    'border-destructive animate-shake': passwordStatus === 'error',
                                    'border-primary': passwordStatus === 'success',
                                })}
                                />
                                <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 text-primary-foreground hover:bg-transparent"
                                onClick={() => setShowPassword(!showPassword)}
                                >
                                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                <span className="sr-only">{showPassword ? 'Esconder senha' : 'Mostrar senha'}</span>
                                </Button>
                            </div>
                            </div>
                            <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                            Entrar
                            </Button>
                        </form>
                    </CardContent>
                </div>
            </Card>
        </>
      )}
    </div>
  );
}
