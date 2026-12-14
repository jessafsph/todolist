import { z } from "zod";

import {
  TASK_DESCRIPTION_MAX_LENGTH,
  TASK_TITLE_MAX_LENGTH,
} from "@/constants/task.constants";
import { isValidDateKey } from "@/lib/date";

const titleSchema = z
  .string()
  .trim()
  .min(1, "A title is required.")
  .max(
    TASK_TITLE_MAX_LENGTH,
    `Keep the title under ${TASK_TITLE_MAX_LENGTH} characters.`,
  );

const descriptionSchema = z
  .string()
  .trim()
  .max(
    TASK_DESCRIPTION_MAX_LENGTH,
    `Keep the description under ${TASK_DESCRIPTION_MAX_LENGTH} characters.`,
  );

const prioritySchema = z.enum(["low", "medium", "high"]);

const optionalDateKeySchema = z
  .string()
  .trim()
  .refine((value) => value === "" || isValidDateKey(value), {
    message: "Enter a valid date.",
  });

const apiDateKeySchema = z
  .string()
  .refine(isValidDateKey, { message: "Enter a valid date." })
  .nullable();

/** Form schema: date inputs produce an empty string when cleared. */
export const taskFormSchema = z.object({
  title: titleSchema,
  description: descriptionSchema,
  priority: prioritySchema,
  dueDate: optionalDateKeySchema,
});

export type TaskFormValues = z.infer<typeof taskFormSchema>;

/** Payload accepted by the API when creating a task. */
export const createTaskSchema = z.object({
  title: titleSchema,
  description: descriptionSchema.optional(),
  priority: prioritySchema,
  dueDate: apiDateKeySchema.optional(),
});

/** Payload accepted by the API when updating a task. */
export const updateTaskSchema = z
  .object({
    title: titleSchema.optional(),
    description: descriptionSchema.optional(),
    priority: prioritySchema.optional(),
    dueDate: apiDateKeySchema.optional(),
    completed: z.boolean().optional(),
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: "Provide at least one field to update.",
  });

/** Schema used to validate records read back from persistence. */
export const storedTaskSchema = z.object({
  id: z.string().min(1),
  title: z.string(),
  description: z.string(),
  priority: prioritySchema,
  dueDate: z.string().nullable(),
  completed: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  completedAt: z.string().nullable(),
});

export const storedTaskListSchema = z.array(storedTaskSchema);
