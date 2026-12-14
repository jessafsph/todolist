"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  PRIORITY_OPTIONS,
  TASK_DESCRIPTION_MAX_LENGTH,
} from "@/constants/task.constants";
import { getErrorMessage } from "@/lib/errors";
import type { CreateTaskInput, Task } from "@/types/task.types";

import {
  taskFormSchema,
  type TaskFormValues,
} from "../schemas/task.schema";

interface TaskFormProps {
  task?: Task | null;
  onSubmit: (values: CreateTaskInput) => Promise<void>;
  onCancel: () => void;
}

function getDefaultValues(task?: Task | null): TaskFormValues {
  return {
    title: task?.title ?? "",
    description: task?.description ?? "",
    priority: task?.priority ?? "medium",
    dueDate: task?.dueDate ?? "",
  };
}

export function TaskForm({ task, onSubmit, onCancel }: TaskFormProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: getDefaultValues(task),
    mode: "onSubmit",
  });

  const descriptionValue = useWatch({ control, name: "description" });
  const descriptionLength = descriptionValue?.length ?? 0;

  const submitForm = handleSubmit(async (values) => {
    try {
      await onSubmit({
        title: values.title,
        description: values.description,
        priority: values.priority,
        dueDate: values.dueDate === "" ? null : values.dueDate,
      });
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  });

  return (
    <form onSubmit={submitForm} className="space-y-5" noValidate>
      <div className="space-y-1.5">
        <Label htmlFor="task-title">
          Title <span className="text-rose-500">*</span>
        </Label>
        <Input
          id="task-title"
          placeholder="e.g. Prepare the launch checklist"
          autoFocus
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? "task-title-error" : undefined}
          {...register("title")}
        />
        {errors.title ? (
          <p id="task-title-error" className="text-xs font-medium text-rose-600">
            {errors.title.message}
          </p>
        ) : (
          <p className="text-xs text-slate-400">
            Keep it short, specific, and actionable.
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="task-description">Description</Label>
          <span className="text-[11px] tabular-nums text-slate-400">
            {descriptionLength}/{TASK_DESCRIPTION_MAX_LENGTH}
          </span>
        </div>
        <Textarea
          id="task-description"
          placeholder="Add any context, links, or details that will help you finish this task."
          rows={4}
          className="min-h-24 resize-y"
          aria-invalid={Boolean(errors.description)}
          aria-describedby={
            errors.description ? "task-description-error" : undefined
          }
          {...register("description")}
        />
        {errors.description ? (
          <p
            id="task-description-error"
            className="text-xs font-medium text-rose-600"
          >
            {errors.description.message}
          </p>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="task-priority">Priority</Label>
          <Controller
            control={control}
            name="priority"
            render={({ field }) => (
              <Select
                items={PRIORITY_OPTIONS}
                value={field.value}
                onValueChange={(value) => field.onChange(value)}
              >
                <SelectTrigger
                  id="task-priority"
                  onBlur={field.onBlur}
                  className="w-full"
                  aria-invalid={Boolean(errors.priority)}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PRIORITY_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.priority ? (
            <p className="text-xs font-medium text-rose-600">
              {errors.priority.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="task-due-date">Due date</Label>
          <Input
            id="task-due-date"
            type="date"
            aria-invalid={Boolean(errors.dueDate)}
            aria-describedby={
              errors.dueDate ? "task-due-date-error" : undefined
            }
            {...register("dueDate")}
          />
          {errors.dueDate ? (
            <p
              id="task-due-date-error"
              className="text-xs font-medium text-rose-600"
            >
              {errors.dueDate.message}
            </p>
          ) : (
            <p className="text-xs text-slate-400">Optional — pick any day.</p>
          )}
        </div>
      </div>

      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-600 text-white shadow-sm shadow-blue-600/20 hover:bg-blue-700"
        >
          {isSubmitting ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : null}
          {task ? "Save changes" : "Create task"}
        </Button>
      </DialogFooter>
    </form>
  );
}
