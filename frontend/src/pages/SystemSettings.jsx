import { useState } from "react";
import { Settings, User, Bell, ShieldCheck, Save } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const ToggleRow = ({ label, description, checked, onChange }) => (
  <div className="flex items-center justify-between py-4">
    <div>
      <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{label}</p>
      <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-0.5">{description}</p>
    </div>
    <button
      type="button"
      onClick={onChange}
      aria-checked={checked}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-300 ${
        checked ? "bg-zinc-900 dark:bg-white" : "bg-zinc-200 dark:bg-zinc-700"
      }`}
    >
      <span
        className={`inline-block h-4.5 w-4.5 transform rounded-full shadow-sm transition-transform duration-300 ${
          checked ? "translate-x-6 bg-white dark:bg-zinc-900" : "translate-x-1 bg-white dark:bg-zinc-400"
        }`}
      />
    </button>
  </div>
);

const SystemSettings = () => {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [notifications, setNotifications] = useState({
    ticketUpdates: true,
    weeklyDigest: false,
    securityAlerts: true,
  });

  const handleSaveProfile = (e) => {
    e.preventDefault();
    toast.success("Profile details saved");
  };

  const inputClass =
    "w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-2.5 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white focus:border-zinc-900 dark:focus:border-white transition-all duration-200";

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
          <Settings className="h-5 w-5 text-zinc-700 dark:text-zinc-300" strokeWidth={2.2} />
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-white tracking-tight">System Settings</h1>
          <p className="text-zinc-400 dark:text-zinc-500 text-sm mt-0.5">Manage your profile, notifications, and security</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form
          onSubmit={handleSaveProfile}
          className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm space-y-5"
        >
          <div className="flex items-center gap-2.5 mb-2">
            <User className="h-4 w-4 text-zinc-400 dark:text-zinc-500" strokeWidth={2.1} />
            <p className="text-sm font-semibold text-zinc-900 dark:text-white">Profile details</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">Full name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">Email address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">Role</label>
            <input
              type="text"
              value={user?.role === "admin" ? "Administrator" : "Client"}
              disabled
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-4 py-2.5 text-sm text-zinc-400 dark:text-zinc-500 cursor-not-allowed"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 dark:bg-white px-4 py-2.5 text-sm font-semibold text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-all duration-200"
          >
            <Save className="h-3.5 w-3.5" strokeWidth={2.2} />
            Save changes
          </button>
        </form>

        <div className="space-y-6">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm">
            <div className="flex items-center gap-2.5 mb-1">
              <Bell className="h-4 w-4 text-zinc-400 dark:text-zinc-500" strokeWidth={2.1} />
              <p className="text-sm font-semibold text-zinc-900 dark:text-white">Notifications</p>
            </div>
            <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
              <ToggleRow
                label="Ticket updates"
                description="Get notified when your tickets change status"
                checked={notifications.ticketUpdates}
                onChange={() => setNotifications((p) => ({ ...p, ticketUpdates: !p.ticketUpdates }))}
              />
              <ToggleRow
                label="Weekly digest"
                description="A summary of activity every Monday morning"
                checked={notifications.weeklyDigest}
                onChange={() => setNotifications((p) => ({ ...p, weeklyDigest: !p.weeklyDigest }))}
              />
              <ToggleRow
                label="Security alerts"
                description="Immediate alerts for unusual account activity"
                checked={notifications.securityAlerts}
                onChange={() => setNotifications((p) => ({ ...p, securityAlerts: !p.securityAlerts }))}
              />
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <ShieldCheck className="h-4 w-4 text-zinc-400 dark:text-zinc-500" strokeWidth={2.1} />
              <p className="text-sm font-semibold text-zinc-900 dark:text-white">Security</p>
            </div>
            <button
              type="button"
              onClick={() => toast.success("Password reset link sent to your email")}
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:border-zinc-900 dark:hover:border-white hover:text-zinc-900 dark:hover:text-white transition-all duration-200"
            >
              Send password reset link
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;