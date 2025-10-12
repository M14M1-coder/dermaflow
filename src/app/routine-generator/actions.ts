'use server';

import { personalizedSkincareRoutine, PersonalizedSkincareRoutineInput } from '@/ai/flows/personalized-skincare-routine';
import { z } from 'zod';

export const routineSchema = z.object({
    skinType: z.string().min(1, { message: "Por favor, selecione seu tipo de pele." }),
    concerns: z.string().min(10, { message: "Por favor, descreva suas preocupações com um pouco mais de detalhe." }),
    lifestyle: z.string().min(10, { message: "Por favor, descreva seu estilo de vida com um pouco mais de detalhe." }),
    timeOfDay: z.string().min(1, { message: "Por favor, selecione o período do dia." }),
});

export type FormState = {
    message: string;
    fields?: Record<string, string>;
    issues?: string[];
    data?: {
        routine: string;
        reminders: string;
    };
}

export async function generateRoutine(
    prevState: FormState,
    data: FormData
): Promise<FormState> {
    const formData = Object.fromEntries(data);
    const parsed = routineSchema.safeParse(formData);

    if (!parsed.success) {
        const issues = parsed.error.issues.map((issue) => issue.message);
        return {
            message: "Falha na validação. Verifique os campos.",
            issues
        };
    }

    try {
        const result = await personalizedSkincareRoutine(parsed.data as PersonalizedSkincareRoutineInput);
        return {
            message: "Sua rotina personalizada foi gerada com sucesso!",
            data: result,
        };
    } catch (error) {
        return {
            message: "Ocorreu um erro ao gerar sua rotina. Por favor, tente novamente mais tarde.",
        };
    }
}
