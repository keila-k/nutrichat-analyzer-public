import { z } from "zod";

export const NutritionItemSchema = z.object({
  name: z.string().min(1),
  portion: z.string().min(1),
  calories: z.number().nonnegative(),
  protein: z.number().nonnegative(),
  carbs: z.number().nonnegative(),
  fat: z.number().nonnegative(),
});

export const NutritionSchema = z.object({
  totalCalories: z.number().int().nonnegative(),
  totalProtein: z.number().nonnegative(),
  totalCarbs: z.number().nonnegative(),
  totalFat: z.number().nonnegative(),
  items: z.array(NutritionItemSchema),
  assumptions: z.array(z.string()).optional(),
  warnings: z.array(z.string()).optional(),
});

export const NutriChatModelResponseSchema = z.object({
  textResponse: z.string(),
  containsFood: z.boolean(),
  nutrition: NutritionSchema,
});

export type NutritionItem = z.infer<typeof NutritionItemSchema>;
export type Nutrition = z.infer<typeof NutritionSchema>;
export type NutriChatModelResponse = z.infer<typeof NutriChatModelResponseSchema>;