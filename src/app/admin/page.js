import AdminDashboard from "@/components/AdminDashboard";

export const metadata = {
  title: "Concierge Inbox — Opulent Event Planners",
  description:
    "Private enquiry management studio for Opulent Event Planners.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <div className="bg-[#F7F4ED] text-[#20332F] min-h-screen pt-[72px] sm:pt-[92px]">
      <section className="px-4 sm:px-10 lg:px-14 py-10 sm:py-14">
        <div className="max-w-[1360px] mx-auto">
          <AdminDashboard />
        </div>
      </section>
    </div>
  );
}
