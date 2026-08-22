import ProfileForm from "@/components/settings/ProfileForm";
import SettingsForm from "@/components/settings/SettingsForm";

export default function ProfileSettingsPage() {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Page Header */}
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
            Account Settings
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400">
            Manage your account settings and preferences.
          </p>
        </div>

        {/* Page Layout */}
        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8">
          {/* Sidebar Navigation */}
          <aside className="space-y-1">
            <nav className="flex flex-col gap-1">
              <a
                href="/settings/profile"
                className="px-3 py-2 text-sm font-medium rounded-md bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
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
                className="px-3 py-2 text-sm font-medium rounded-md text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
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

          {/* Main Content */}
          <section className="space-y-8">
            {/* Profile Form Section */}
            <div className="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
                Profile Information
              </h2>
              <ProfileForm />
            </div>

            {/* Settings Form Section */}
            <div className="bg-white dark:bg-zinc-800 p-6 rounded-lg shadow">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
                Account Settings
              </h2>
              <SettingsForm />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}