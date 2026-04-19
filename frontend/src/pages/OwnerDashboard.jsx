import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { DashboardLayout } from "@/components/DashboardLayout";
import { dataStore, useAuth } from "@/context/AuthContext";
import { BedDouble, CalendarCheck, IndianRupee, LayoutDashboard, Pencil, Plus, Trash2, Users2 } from "lucide-react";

const MENU = [
  { to: "/owner", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/owner/add", label: "Add PG", icon: Plus },
  { to: "/owner/bookings", label: "Bookings", icon: CalendarCheck },
];

export default function OwnerDashboard() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [tick, setTick] = useState(0);

  const myPGs = useMemo(() => dataStore.getPGs().filter((p) => p.ownerId === user.id || p.ownerId === "owner-1"), [user, tick]);
  const myBookings = useMemo(() => {
    const bks = dataStore.getBookings();
    const pgIds = new Set(myPGs.map((p) => p.id));
    return bks.filter((b) => pgIds.has(b.pgId));
  }, [myPGs]);

  const totalRevenue = myBookings.filter((b) => b.status === "confirmed").reduce((a, b) => a + b.amount, 0);

  const remove = (id) => {
    dataStore.deletePG(id);
    setTick((t) => t + 1);
    toast.success("PG removed");
  };

  return (
    <DashboardLayout
      title={`Hey ${user?.name?.split(" ")[0] || "Owner"} 👋`}
      subtitle="Manage your properties, track bookings, and grow your business."
      menu={MENU}
      testId="owner-dashboard"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-testid="owner-stats">
        <Stat label="Total PGs" value={myPGs.length} icon={BedDouble} tone="emerald" />
        <Stat label="Active Tenants" value={myBookings.filter((b) => b.status === "confirmed").length} icon={Users2} tone="orange" />
        <Stat label="Pending requests" value={myBookings.filter((b) => b.status === "pending").length} icon={CalendarCheck} tone="emerald" />
        <Stat label="MRR" value={`₹${totalRevenue.toLocaleString("en-IN")}`} icon={IndianRupee} tone="orange" />
      </div>

      <div className="mt-10 flex items-center justify-between">
        <h3 className="font-heading text-xl font-semibold">My listings</h3>
        <Link to="/owner/add" className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800" data-testid="add-pg-btn">
          <Plus className="h-4 w-4" /> Add new PG
        </Link>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-soft">
        <table className="w-full text-sm" data-testid="owner-listings-table">
          <thead className="bg-gray-50 text-xs uppercase tracking-widest text-gray-500">
            <tr>
              <th className="px-4 py-3 text-left">PG</th>
              <th className="px-4 py-3 text-left">Location</th>
              <th className="px-4 py-3 text-left">Rent</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {myPGs.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-10 text-center text-gray-500">
                  No PGs yet. <Link to="/owner/add" className="font-semibold text-emerald-700 hover:underline">Add your first</Link>
                </td>
              </tr>
            ) : (
              myPGs.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50" data-testid={`pg-row-${p.id}`}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={p.images[0]} alt="" className="h-10 w-14 rounded-lg object-cover" />
                      <div>
                        <div className="font-semibold text-gray-900">{p.title}</div>
                        <div className="text-xs text-gray-500">{p.type} · {p.sharing}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{p.location}</td>
                  <td className="px-4 py-3 font-semibold text-gray-900">₹{p.price.toLocaleString("en-IN")}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${p.status === "approved" ? "bg-emerald-50 text-emerald-700" : p.status === "pending" ? "bg-orange-50 text-orange-700" : "bg-red-50 text-red-700"}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => nav(`/owner/edit/${p.id}`)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:border-emerald-300 hover:text-emerald-700" data-testid={`edit-pg-${p.id}`}>
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button onClick={() => remove(p.id)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50" data-testid={`delete-pg-${p.id}`}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}

const Stat = ({ label, value, icon: Icon, tone }) => (
  <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-soft">
    <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${tone === "emerald" ? "bg-emerald-50 text-emerald-700" : "bg-orange-50 text-orange-700"}`}>
      <Icon className="h-5 w-5" />
    </div>
    <div className="mt-4 text-xs uppercase tracking-widest text-gray-400">{label}</div>
    <div className="mt-1 font-heading text-2xl font-bold text-gray-900">{value}</div>
  </div>
);
