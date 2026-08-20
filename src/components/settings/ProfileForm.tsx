"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema, type ProfileFormValues } from "@/lib/validations/profile";
import { Loader2, User, Mail, FileText, Link as LinkIcon, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProfileForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      username: "",
      email: "",
      bio: "",
      avatarUrl: "",
    },
  });

  const onSubmit = async (data: ProfileFormValues) => {
    setIsSubmitting(true);
    setIsSuccess(false);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    console.log("Form submitted:", data);
    setIsSubmitting(false);
    setIsSuccess(true);
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl mx-auto p-6 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight">Profile Settings</h2>
        <p className="text-zinc-500 dark:text-zinc-400">Update your public profile information.</p>
      </div>

      <div className="space-y-4">
        {/* Username */}
        <div className="space-y-2">
          <label htmlFor="username" className="text-sm font-medium flex items-center gap-2">
            <User className="w-4 h-4" /> Username
          </label>
          <input
            {...register("username")}
            id="username"
            placeholder="johndoe"
            className={cn(
              "w-full px-3 py-2 bg-transparent border rounded-md outline-none transition-all focus:ring-2",
              errors.username 
                ? "border-red-500 focus:ring-red-500/20" 
                : "border-zinc-200 dark:border-zinc-700 focus:ring-blue-500/20 focus:border-blue-500"
            )}
          />
          {errors.username && <p className="text-xs text-red-500 font-medium">{errors.username.message}</p>}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium flex items-center gap-2">
            <Mail className="w-4 h-4" /> Email Address
          </label>
          <input
            {...register("email")}
            id="email"
            type="email"
            placeholder="john@example.com"
            className={cn(
              "w-full px-3 py-2 bg-transparent border rounded-md outline-none transition-all focus:ring-2",
              errors.email 
                ? "border-red-500 focus:ring-red-500/20" 
                : "border-zinc-200 dark:border-zinc-700 focus:ring-blue-500/20 focus:border-blue-500"
            )}
          />
          {errors.email && <p className="text-xs text-red-500 font-medium">{errors.email.message}</p>}
        </div>

        {/* Bio */}
        <div className="space-y-2">
          <label htmlFor="bio" className="text-sm font-medium flex items-center gap-2">
            <FileText className="w-4 h-4" /> Bio
          </label>
          <textarea
            {...register("bio")}
            id="bio"
            rows={4}
            placeholder="Tell us a bit about yourself..."
            className={cn(
              "w-full px-3 py-2 bg-transparent border rounded-md outline-none transition-all focus:ring-2 resize-none",
              errors.bio 
                ? "border-red-500 focus:ring-red-500/20" 
                : "border-zinc-200 dark:border-zinc-700 focus:ring-blue-500/20 focus:border-blue-500"
            )}
          />
          <div className="flex justify-between items-center">
            {errors.bio && <p className="text-xs text-red-500 font-medium">{errors.bio.message}</p>}
            <p className="text-[10px] text-zinc-400 ml-auto">Max 160 characters</p>
          </div>
        </div>

        {/* Avatar URL */}
        <div className="space-y-2">
          <label htmlFor="avatarUrl" className="text-sm font-medium flex items-center gap-2">
            <LinkIcon className="w-4 h-4" /> Avatar URL
          </label>
          <input
            {...register("avatarUrl")}
            id="avatarUrl"
            placeholder="https://example.com/avatar.jpg"
            className={cn(
              "w-full px-3 py-2 bg-transparent border rounded-md outline-none transition-all focus:ring-2",
              errors.avatarUrl 
                ? "border-red-500 focus:ring-red-500/20" 
                : "border-zinc-200 dark:border-zinc-700 focus:ring-blue-500/20 focus:border-blue-500"
            )}
          />
          {errors.avatarUrl && <p className="text-xs text-red-500 font-medium">{errors.avatarUrl.message}</p>}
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
            "Save Profile"
          )}
        </button>

        {isSuccess && (
          <div className="flex items-center justify-center gap-2 text-green-600 dark:text-green-400 text-sm font-medium animate-in fade-in slide-in-from-bottom-2 duration-300">
            <CheckCircle2 className="w-4 h-4" /> Profile updated successfully!
          </div>
        )}
      </div>
    </form>
  );
}
