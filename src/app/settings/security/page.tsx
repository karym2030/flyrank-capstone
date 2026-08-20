import SecurityForm from "@/components/settings/SecurityForm";

export default function SecuritySettingsPage() {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
            Account Settings
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400">
            Manage your account settings and preferences.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8">
          <aside className="space-y-1">
            <nav className="flex flex-col gap-1">
              <a 
                href="/settings/profile" 
                className="px-3 py-2 text-sm font-medium rounded-md text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
              >
                Profile
              </a>
              <a 
                href="#" 
                className="px-3 py-2 text-sm font-medium rounded-md text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
              >
                Notifications
              </a>
              <a 
                href="/settings/security" 
                className="px-3 py-2 text-sm font-medium rounded-md bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
              >
                Security
              </a>
              <a 
                href="#" 
                className="px-3 py-2 text-sm font-medium rounded-md text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
              >
                Billing
              </a>
            </nav>
          </aside>
          
          <section>
            <SecurityForm />
          </section>
        </div>
      </div>
    </main>
  );
}
