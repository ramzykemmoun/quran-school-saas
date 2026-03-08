import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const supabase = await createClient(cookieStore);

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (!user || error) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">لوحة التحكم</h1>
          <div className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium border border-green-200">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            متصل الآن
          </div>
        </div>

        {/* User Profile Card */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 opacity-50"></div>

          <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-20 h-20 bg-linear-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-blue-200">
              {user.email?.[0].toUpperCase()}
            </div>

            <div className="flex-1">
              <h2 className="text-xl font-bold text-slate-800 mb-1">
                {user.email?.split("@")[0]}
              </h2>
              <p className="text-slate-500 text-sm mb-4">{user.email}</p>

              <div className="flex flex-wrap gap-3">
                <div className="bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 text-xs text-slate-600">
                  <span className="font-semibold block text-[10px] uppercase opacity-50">
                    User ID
                  </span>
                  {user.id}
                </div>
                <div className="bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 text-xs text-slate-600">
                  <span className="font-semibold block text-[10px] uppercase opacity-50">
                    Last Sign In
                  </span>
                  {new Date(user.last_sign_in_at!).toLocaleDateString("ar-DZ")}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-500 px-2">
            البيانات التقنية (Raw JSON)
          </h3>
          <div className="bg-[#0F172A] rounded-2xl p-6 shadow-2xl border border-slate-800 relative">
            <div className="absolute top-4 right-4 text-[10px] text-slate-500 font-mono">
              SUPABASE_AUTH_OBJECT
            </div>
            <pre className="text-blue-400 font-mono text-sm overflow-auto max-h-[400px] scrollbar-hide">
              {JSON.stringify(user, null, 2)}
            </pre>
          </div>
        </div>

        <div className="flex justify-end">
          <form action="/auth/signout" method="post">
            <button className="text-sm text-red-500 font-medium hover:bg-red-50 px-4 py-2 rounded-xl transition-all">
              تسجيل الخروج
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
