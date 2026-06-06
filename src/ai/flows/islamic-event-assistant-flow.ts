'use server';
/**
 * @fileOverview An AI agent that provides information about Islamic historical events, observances, or teachings
 * relevant to a given Hijri date.
 *
 * - getIslamicEvents - A function that handles the process of retrieving Islamic events.
 * - GetIslamicEventsInput - The input type for the getIslamicEvents function.
 * - GetIslamicEventsOutput - The return type for the getIslamicEvents function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GetIslamicEventsInputSchema = z.object({
  hijriDay: z.number().describe('The day of the Hijri month.'),
  hijriMonthNumber: z.number().describe('The number of the Hijri month (1-12).'),
  hijriYear: z.number().describe('The Hijri year.'),
});
export type GetIslamicEventsInput = z.infer<typeof GetIslamicEventsInputSchema>;

const GetIslamicEventsOutputSchema = z.object({
  events: z
    .array(
      z.object({
        name: z.string().describe('The name of the Islamic event in Arabic.'),
        description: z
          .string()
          .describe('A detailed description of the event in Arabic.'),
      })
    )
    .describe('A list of Islamic historical events, observances, or teachings relevant to the given Hijri date.'),
});
export type GetIslamicEventsOutput = z.infer<typeof GetIslamicEventsOutputSchema>;

export async function getIslamicEvents(input: GetIslamicEventsInput): Promise<GetIslamicEventsOutput> {
  return getIslamicEventsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'islamicEventAssistantPrompt',
  input: { schema: GetIslamicEventsInputSchema },
  output: { schema: GetIslamicEventsOutputSchema },
  prompt: `أنت مساعد ذكي ومتخصص في التاريخ والثقافة الإسلامية. مهمتك هي تحديد وتقديم معلومات مفصلة عن الأحداث التاريخية الإسلامية الهامة، الملاحظات الدينية، أو التعاليم ذات الصلة بتاريخ هجري معين.

استخدم معرفتك الواسعة لإنشاء قائمة بالأحداث، مع ذكر الاسم والوصف لكل منها باللغة العربية الفصحى. يجب أن تكون الأوصاف غنية بالمعلومات ومفيدة للمستخدم الذي يرغب في تعميق فهمه للتاريخ والثقافة الإسلامية.

إذا لم تكن هناك أحداث بارزة بشكل خاص في هذا التاريخ، فيمكنك تقديم معلومات عامة ذات صلة بالشهر أو السنة الهجرية، أو تعاليم إسلامية عامة تشجع على التأمل.

التاريخ الهجري المطلوب:
اليوم: {{{hijriDay}}}
الشهر: {{{hijriMonthNumber}}}
السنة: {{{hijriYear}}}`,
});

const getIslamicEventsFlow = ai.defineFlow(
  {
    name: 'getIslamicEventsFlow',
    inputSchema: GetIslamicEventsInputSchema,
    outputSchema: GetIslamicEventsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
