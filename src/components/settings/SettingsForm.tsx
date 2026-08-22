"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Lock, Loader2, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { settingsSchema, type SettingsFormValues } from "@/lib/validations/settings";

const SettingsForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (_data: SettingsFormValues) => {
    setIsSubmitting(true);
    setIsSuccess(false);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 w-full"
      aria-labelledby="settings-form-title"
    >
      <h3 id="settings-form-title" className="sr-only">
        Update account settings
      </h3>
      <div className="space-y-4">
        {/* Email */}
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium flex items-center gap-2">
            <Mail className="w-4 h-4" /> Email Address
          </label>
          <input
            {...register("email")}
            id="email"
            type="email"
            className={cn(
              "w-full px-3 py-2 bg-transparent border rounded-md outline-none transition-all focus:ring-2",
              errors.email
                ? "border-red-500 focus:ring-red-500/20"
                : "border-zinc-200 dark:border-zinc-700 focus:ring-blue-500/20 focus:border-blue-500"
            )}
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="text-xs text-red-500 font-medium">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium flex items-center gap-2">
            <Lock className="w-4 h-4" /> Password
          </label>
          <input
            {...register("password")}
            id="password"
            type="password"
            className={cn(
              "w-full px-3 py-2 bg-transparent border rounded-md outline-none transition-all focus:ring-2",
              errors.password
                ? "border-red-500 focus:ring-red-500/20"
                : "border-zinc-200 dark:border-zinc-700 focus:ring-blue-500/20 focus:border-blue-500"
            )}
            aria-invalid={errors.password ? "true" : "false"}
            aria-describedby={errors.password ? "password-error" : undefined}
          />
          {errors.password && (
            <p id="password-error" className="text-xs text-red-500 font-medium">
              {errors.password.message}
            </p>
          )}
        </div>
      </div>

      <div className="pt-2 flex flex-col gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(
            "w-full py-2.5 px-4 rounded-md font-semibold text-white transition-all flex items-center justify-center gap-2",
            isSubmitting
              ? "bg-zinc-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 active:scale-[0.98]"
          )}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Saving...
            </>
          ) : (
            "Save"
          )}
        </button>

        {isSuccess && (
          <div role="status" className="flex items-center justify-center gap-2 text-green-600 dark:text-green-400 text-sm font-medium animate-in fade-in slide-in-from-bottom-2 duration-300">
            <CheckCircle2 className="w-4 h-4" /> Settings saved successfully!
          </div>
        )}
      </div>
    </form>
  );
};

export default SettingsForm;
