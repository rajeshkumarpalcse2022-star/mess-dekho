import { useMemo, useState } from "react";
import { toast } from "sonner";
import { DashboardLayout } from "@/components/DashboardLayout";
import { dataStore } from "@/context/AuthContext";
import { BedDouble, Check, LayoutDashboard, Shield, Trash2, Users, X } from "lucide-react";

const MENU = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/users", label: "Users", icon: Users },
];

export default function AdminDashboard() {
  const [tick, setTick] = useState(0);
  const { pgs, users, bookings, pending } = useMemo(() => {
    const pgs = dataStore.getPGs();
    return {
      pgs,
      users: dataStore.getUsers(),
      bookings: dataStore.getBookings(),
      pending: pgs.filter((p) => p.status === "pending"),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick]);

  const approve = (id) => {
    dataStore.updatePG(id, { status: "approved" });
    setTick((t) => t + 1);
    toast.success("PG approved and live");
  };
  const reject = (id) => {
    dataStore.updatePG(id, { status: "rejected" });
    setTick((t) => t + 1);
    toast.success("PG rejected");
  };
  const removeUser = (id) => {
    dataStore.deleteUser(id);
    setTick((t) => t + 1);
    toast.success("User removed");
  };

  return (
    <DashboardLayout
      title="Admin Command Center"
      subtitle="Keep the marketplace healthy — approve listings, manage users, and watch bookings flow."
      menu={MENU}
      testId="admin-dashboard"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-testid="admin-stats">
        <Stat label="Total PGs" value={pgs.length} icon={BedDouble} tone="emerald" />
        <Stat label="Pending approvals" value={pending.length} icon={Shield} tone="orange" />
        <Stat label="Total users" value={users.length} icon={Users} tone="emerald" />
        <Stat label="Total bookings" value={bookings.length} icon={LayoutDashboard} tone="orange" />
      </div>

      <h3 className="mt-10 font-heading text-xl font-semibold">Pending approvals</h3>
      <div className="mt-4 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-soft">
        <table className="w-full text-sm" data-testid="admin-pending-table">
          <thead className="bg-gray-50 text-xs uppercase tracking-widest text-gray-500">
            <tr>
              <th className="px-4 py-3 text-left">PG</th>
              <th className="px-4 py-3 text-left">Owner</th>
              <th className="px-4 py-3 text-left">City</th>
              <th className="px-4 py-3 text-left">Rent</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {pending.length === 0 ? (
              <tr><td colSpan={5} className="p-10 text-center text-gray-500">All caught up! No pending approvals.</td></tr>
            ) : pending.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50" data-testid={`pending-row-${p.id}`}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img src={p.images[0]} alt="" className="h-10 w-14 rounded-lg object-cover" />
                    <div className="font-semibold text-gray-900">{p.title}</div>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-600">{p.ownerName}</td>
                <td className="px-4 py-3 text-gray-600">{p.city}</td>
                <td className="px-4 py-3 font-semibold text-gray-900">₹{p.price.toLocaleString("en-IN")}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => approve(p.id)} className="flex items-center gap-1 rounded-full bg-emerald-700 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-800" data-testid={`admin-approve-${p.id}`}>
                      <Check className="h-3 w-3" /> Approve
                    </button>
                    <button onClick={() => reject(p.id)} className="flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-100" data-testid={`admin-reject-${p.id}`}>
                      <X className="h-3 w-3" /> Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="mt-10 font-heading text-xl font-semibold">All users</h3>
      <div className="mt-4 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-soft">
        <table className="w-full text-sm" data-testid="admin-users-table">
          <thead className="bg-gray-50 text-xs uppercase tracking-widest text-gray-500">
            <tr>
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Role</th>
              <th className="px-4 py-3 text-left">Joined</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50" data-testid={`user-row-${u.id}`}>
                <td className="px-4 py-3 font-semibold text-gray-900">{u.name}</td>
                <td className="px-4 py-3 text-gray-600">{u.email}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${
                    u.role === "admin" ? "bg-orange-50 text-orange-700" :
                    u.role === "owner" ? "bg-emerald-50 text-emerald-700" :
                    "bg-gray-100 text-gray-600"
                  }`}>
                    {u.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-600">{u.createdAt}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end">
                    {u.role !== "admin" ? (
                      <button onClick={() => removeUser(u.id)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50" data-testid={`admin-delete-user-${u.id}`}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <span className="text-xs text-gray-400">—</span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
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
