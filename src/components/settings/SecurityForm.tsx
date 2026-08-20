"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { securitySchema, type SecurityFormValues } from "@/lib/validations/security";
import { Loader2, Lock, Key, Shield, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SecurityForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SecurityFormValues>({
    resolver: zodResolver(securitySchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
      enableTwoFactor: false,
    },
  });

  const onSubmit = async (data: SecurityFormValues) => {
    setIsSubmitting(true);
    setIsSuccess(false);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("Security settings updated:", {
      enableTwoFactor: data.enableTwoFactor,
      // Passwords are omitted/hidden for security logging
    });
    
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();

    // Reset success message after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 max-w-2xl mx-auto p-6 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm"
    >
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <Shield className="w-6 h-6 text-blue-600" /> Security Settings
        </h2>
        <p className="text-zinc-500 dark:text-zinc-400">
          Update your password and secure your account.
        </p>
      </div>

      <div className="space-y-4">
        {/* Current Password */}
        <div className="space-y-2">
          <label htmlFor="currentPassword" className="text-sm font-medium flex items-center gap-2">
            <Lock className="w-4 h-4" /> Current Password
          </label>
          <input
            {...register("currentPassword")}
            id="currentPassword"
            type="password"
            placeholder="••••••••"
            className={cn(
              "w-full px-3 py-2 bg-transparent border rounded-md outline-none transition-all focus:ring-2",
              errors.currentPassword
                ? "border-red-500 focus:ring-red-500/20"
                : "border-zinc-200 dark:border-zinc-700 focus:ring-blue-500/20 focus:border-blue-500"
            )}
          />
          {errors.currentPassword && (
            <p className="text-xs text-red-500 font-medium">{errors.currentPassword.message}</p>
          )}
        </div>

        {/* New Password */}
        <div className="space-y-2">
          <label htmlFor="newPassword" className="text-sm font-medium flex items-center gap-2">
            <Key className="w-4 h-4" /> New Password
          </label>
          <input
            {...register("newPassword")}
            id="newPassword"
            type="password"
            placeholder="••••••••"
            className={cn(
              "w-full px-3 py-2 bg-transparent border rounded-md outline-none transition-all focus:ring-2",
              errors.newPassword
                ? "border-red-500 focus:ring-red-500/20"
                : "border-zinc-200 dark:border-zinc-700 focus:ring-blue-500/20 focus:border-blue-500"
            )}
          />
          {errors.newPassword && (
            <p className="text-xs text-red-500 font-medium">{errors.newPassword.message}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="space-y-2">
          <label htmlFor="confirmPassword" className="text-sm font-medium flex items-center gap-2">
            <Key className="w-4 h-4" /> Confirm New Password
          </label>
          <input
            {...register("confirmPassword")}
            id="confirmPassword"
            type="password"
            placeholder="••••••••"
            className={cn(
              "w-full px-3 py-2 bg-transparent border rounded-md outline-none transition-all focus:ring-2",
              errors.confirmPassword
                ? "border-red-500 focus:ring-red-500/20"
                : "border-zinc-200 dark:border-zinc-700 focus:ring-blue-500/20 focus:border-blue-500"
            )}
          />
          {errors.confirmPassword && (
            <p className="text-xs text-red-500 font-medium">{errors.confirmPassword.message}</p>
          )}
        </div>

        {/* 2FA Toggle */}
        <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
          <div className="space-y-0.5">
            <label htmlFor="enableTwoFactor" className="text-sm font-medium">
              Two-Factor Authentication (2FA)
            </label>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Add an extra layer of security to your account.
            </p>
          </div>
          <input
            {...register("enableTwoFactor")}
            id="enableTwoFactor"
            type="checkbox"
            className="w-4 h-4 text-blue-600 border-zinc-300 rounded focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="pt-4 flex flex-col gap-3">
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
              <Loader2 className="w-4 h-4 animate-spin" /> Saving Changes...
            </>
          ) : (
            "Update Security Settings"
          )}
        </button>

        {isSuccess && (
          <div className="flex items-center justify-center gap-2 text-green-600 dark:text-green-400 text-sm font-medium animate-in fade-in slide-in-from-bottom-2 duration-300">
            <CheckCircle2 className="w-4 h-4" /> Password updated successfully!
          </div>
        )}
      </div>
    </form>
  );
}
