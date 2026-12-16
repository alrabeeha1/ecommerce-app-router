import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Manage your MyShop admin dashboard.",
};

export default function AdminPage() {
  return (
    <div className="container my-5">
      <h1>Admin Dashboard</h1>
      <p>Welcome! You have accessed the Admin page.</p>
    </div>
  );
}
