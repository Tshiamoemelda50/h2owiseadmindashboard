import Layout from "@/components/Layout";
import { UserStats } from "@/components/users/user-stats";
import { CustomerTable } from "@/components/users/user-table";
import { TechnicianTable } from "@/components/users/technician-table";
import { UserGroups } from "@/components/users/user-groups";
import { AddUserModal } from "@/components/users/add-user-modal";
import React, { useState } from "react";

export default function Users() {
  const [addUserOpen, setAddUserOpen] = useState(false);
  return (
    <Layout>
      <AddUserModal open={addUserOpen} onClose={() => setAddUserOpen(false)} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-8">
        {/* User Stats & User Groups */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <UserStats onAddUser={() => setAddUserOpen(true)} />
        </div>
        <div className="lg:col-span-4 flex flex-col gap-6">
          <UserGroups />
        </div>
        {/* Customer Table */}
        <div className="lg:col-span-12 flex flex-col gap-6">
          <CustomerTable />
        </div>
        {/* Technician Table */}
        <div className="lg:col-span-12 flex flex-col gap-6">
          <TechnicianTable />
        </div>
      </div>
    </Layout>
  );
}
