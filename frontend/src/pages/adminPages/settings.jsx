import { FiCamera } from "react-icons/fi";

export default function Settings() {
  return (
    <main className="flex-1 overflow-y-auto p-4 sm:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-1">
          Settings
        </h1>
        <p className="text-sm font-semibold text-gray-500">
          Manage your experience provider account and security preferences.
        </p>
      </div>

      <div className="max-w-4xl space-y-6 pb-10">
        <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-900">
              Profile Information
            </h2>
          </div>

          <div className="flex flex-col md:flex-row gap-8">
            <div className="relative w-24 h-24 flex-shrink-0">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
                alt="Profile"
                className="w-full h-full rounded-2xl object-cover shadow-sm border border-gray-200"
              />
              <button className="absolute -bottom-2 -right-2 bg-[#0073b1] text-white p-1.5 rounded-full shadow-md border-2 border-white hover:scale-105 transition-transform">
                <FiCamera className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  defaultValue="Marco Silva"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0073b1]/40 text-sm font-medium text-gray-900"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  defaultValue="marco.silva@tropicaltravels.com"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0073b1]/40 text-sm font-medium text-gray-900"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="text"
                  defaultValue="+1 (555) 982-3412"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0073b1]/40 text-sm font-medium text-gray-900"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  defaultValue="Bali, Indonesia"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0073b1]/40 text-sm font-medium text-gray-900"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-700 mb-2">
                  Bio
                </label>
                <textarea
                  rows="3"
                  defaultValue="Professional surfing instructor and eco-tour guide based in Bali. Over 10 years of experience showcasing the hidden gems of the archipelago."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0073b1]/40 text-sm font-medium text-gray-900 resize-none"
                ></textarea>
              </div>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button className="bg-[#0073b1] text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-blue-800 transition-colors shadow-sm">
              Save Changes
            </button>
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-900">Security</h2>
            <span className="bg-green-50 text-green-600 text-[10px] font-extrabold px-3 py-1 rounded-full tracking-wider uppercase">
              Account Secure
            </span>
          </div>

          <div className="flex flex-col md:flex-row gap-8 border-t border-gray-100 pt-6">
            <div className="flex-1 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2">
                  Current Password
                </label>
                <input
                  type="password"
                  defaultValue="........"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0073b1]/40 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2">
                  New Password
                </label>
                <input
                  type="password"
                  defaultValue="........"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0073b1]/40 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  defaultValue="........"
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0073b1]/40 text-sm"
                />
              </div>
              <button className="w-full bg-[#0a192f] text-white py-3 rounded-xl font-bold text-sm hover:bg-gray-900 transition-colors mt-2">
                Update Password
              </button>
            </div>
          </div>
        </section>

        <section className="bg-red-50/50 rounded-2xl border border-red-100 p-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="text-sm font-bold text-red-700 mb-1">
              Delete Account
            </h3>
            <p className="text-xs text-red-500 font-medium">
              Permanently remove your account and all associated data. This
              action cannot be undone.
            </p>
          </div>
          <button className="whitespace-nowrap bg-white text-red-600 border border-red-200 px-5 py-2.5 rounded-full font-bold text-xs hover:bg-red-50 transition-colors shadow-sm">
            Delete Account
          </button>
        </section>
      </div>
    </main>
  );
}
