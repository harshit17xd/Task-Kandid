import RQProvider from "@/lib/query";
import Link from "next/link";
import { useSidebar } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  return (
    <RQProvider>
      <div className="min-h-dvh flex">
        <aside className="w-64 shrink-0 border-r bg-gray-100">
          <div className="p-4 font-semibold text-gray-700">Linkbird.ai</div>
          <Separator />
          <nav className="p-2 space-y-1">
            <Link className="block px-3 py-2 rounded hover:bg-gray-200" href="/dashboard">Dashboard</Link>
            <Link className="block px-3 py-2 rounded hover:bg-gray-200" href="/leads">Leads</Link>
            <Link className="block px-3 py-2 rounded hover:bg-gray-200" href="/campaigns">Campaigns</Link>
            <Link className="block px-3 py-2 rounded hover:bg-gray-200" href="/settings">Settings</Link>
          </nav>
          <Separator />
          <form className="p-2" action="/api/auth/signout" method="post">
            <Button variant="outline" className="w-full">Logout</Button>
          </form>
        </aside>
        <main className="flex-1">
          <header className="h-14 border-b flex items-center px-4 text-sm text-gray-600">
            {/* Breadcrumbs placeholder */}
            <div>Home / <span className="text-gray-800">Section</span></div>
          </header>
          <div className="p-4">{children}</div>
        </main>
      </div>
    </RQProvider>
  );
}
