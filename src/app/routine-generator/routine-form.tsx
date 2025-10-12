'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { generateRoutine, routineSchema } from './actions';
import type { FormState } from './actions';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Sparkles, Bot, Clock, AlertCircle } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState: FormState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Gerando sua rotina...' : 'Gerar Rotina'}
      <Sparkles className="ml-2 h-4 w-4" />
    </Button>
  );
}

export function RoutineForm() {
  const [state, formAction] = useFormState(generateRoutine, initialState);
  const { toast } = useToast();

  const form = useForm({
    resolver: zodResolver(routineSchema),
    defaultValues: {
      skinType: '',
      concerns: '',
      lifestyle: '',
      timeOfDay: '',
    },
  });

  useEffect(() => {
    if (state.issues || (state.message && !state.data)) {
        toast({
            title: "Erro",
            description: state.message,
            variant: "destructive"
        })
    }
  }, [state, toast])


  if (state.data) {
    return (
        <Card className="max-w-2xl mx-auto animate-in fade-in-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Sparkles className="text-primary"/> Sua Rotina Personalizada</CardTitle>
            <CardDescription>{state.message}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 bg-secondary/50 rounded-lg border">
              <h3 className="font-headline text-xl mb-2 flex items-center gap-2"><Bot /> Rotina Diária</h3>
              <p className="whitespace-pre-wrap text-sm text-foreground/90">{state.data.routine}</p>
            </div>
            <div className="p-4 bg-secondary/50 rounded-lg border">
              <h3 className="font-headline text-xl mb-2 flex items-center gap-2"><Clock /> Lembretes Sugeridos</h3>
              <p className="whitespace-pre-wrap text-sm text-foreground/90">{state.data.reminders}</p>
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-4">
            <p className="text-sm text-muted-foreground">Salve esta rotina ou gere uma nova a qualquer momento.</p>
             <Button onClick={() => window.location.reload()} variant="outline" className="w-full">Gerar Nova Rotina</Button>
          </CardFooter>
        </Card>
    )
  }

  return (
    <Card className="max-w-2xl mx-auto">
        <CardHeader>
            <CardTitle>Crie sua Rotina Personalizada</CardTitle>
            <CardDescription>Responda as perguntas abaixo e nossa IA irá criar um plano de cuidados ideal para você.</CardDescription>
        </CardHeader>
        <Form {...form}>
        <form action={formAction} className="space-y-6">
            <CardContent className="space-y-6">
            <FormField
                control={form.control}
                name="skinType"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Qual seu tipo de pele?</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                    <FormControl>
                        <SelectTrigger>
                        <SelectValue placeholder="Selecione..." />
                        </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="oleosa">Oleosa</SelectItem>
                        <SelectItem value="seca">Seca</SelectItem>
                        <SelectItem value="mista">Mista</SelectItem>
                        <SelectItem value="sensivel">Sensível</SelectItem>
                        <SelectItem value="normal">Normal</SelectItem>
                    </SelectContent>
                    </Select>
                    <FormMessage />
                </FormItem>
                )}
            />

            <FormField
                control={form.control}
                name="concerns"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Quais são suas principais preocupações?</FormLabel>
                    <FormControl>
                    <Textarea placeholder="Ex: Acne cística, cravos, manchas, vermelhidão..." {...field} />
                    </FormControl>
                    <FormDescription>Seja o mais detalhista possível para uma melhor recomendação.</FormDescription>
                    <FormMessage />
                </FormItem>
                )}
            />

            <FormField
                control={form.control}
                name="lifestyle"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Descreva seu estilo de vida e hábitos diários</FormLabel>
                    <FormControl>
                    <Textarea placeholder="Ex: Me alimento bem mas durmo pouco, passo muito tempo no sol, sou estressado(a)..." {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />

            <FormField
                control={form.control}
                name="timeOfDay"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Para qual período do dia é a rotina?</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                    <FormControl>
                        <SelectTrigger>
                        <SelectValue placeholder="Selecione..." />
                        </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="manhã">Manhã</SelectItem>
                        <SelectItem value="noite">Noite</SelectItem>
                        <SelectItem value="ambos">Ambos</SelectItem>
                    </SelectContent>
                    </Select>
                    <FormMessage />
                </FormItem>
                )}
            />
            
            </CardContent>
            <CardFooter>
                <SubmitButton />
            </CardFooter>
        </form>
        </Form>
    </Card>
  );
}
