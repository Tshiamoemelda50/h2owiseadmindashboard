import React, { useState } from "react";
import Layout from "@/components/Layout";

const Settings: React.FC = () => {
  const [editStates, setEditStates] = useState<Record<string, boolean>>({});
  const toggleEdit = (title: string) => {
    setEditStates((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@example.com",
    phone: "0123456789",
  });

  const [password, setPassword] = useState({
    current: "",
    new: "",
  });

  const [tariffRate, setTariffRate] = useState("15.50");

  const [billingCycle, setBillingCycle] = useState("Monthly");

  const [penaltyFee, setPenaltyFee] = useState("10.00");

  const [emailAlerts, setEmailAlerts] = useState(true);

  const [smsNotifications, setSmsNotifications] = useState(false);

  const [paymentGateway, setPaymentGateway] = useState("PayFast");

  return (
    <Layout>
      <div className="space-y-8">
        <h1 className="text-3xl font-bold text-primary">Settings</h1>

        {/* Account Settings */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 space-y-4">
          <h2 className="text-xl font-semibold">Account Settings</h2>

          {/* Edit Profile */}
          <SettingSection
            title="Edit Profile"
            description="Update your name, email, and phone."
            isEditing={!!editStates["Edit Profile"]}
            onToggle={() => toggleEdit("Edit Profile")}
            fields={
              editStates["Edit Profile"] ? (
                <div className="space-y-2">
                  <input
                    className="input"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    placeholder="Full Name"
                  />
                  <input
                    className="input"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    placeholder="Email"
                  />
                  <input
                    className="input"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    placeholder="Phone"
                  />
                </div>
              ) : null
            }
          />

          {/* Change Password */}
          <SettingSection
            title="Change Password"
            description="Secure your account by updating your password."
            isEditing={!!editStates["Change Password"]}
            onToggle={() => toggleEdit("Change Password")}
            fields={
              editStates["Change Password"] ? (
                <div className="space-y-2">
                  <input
                    type="password"
                    className="input"
                    placeholder="Current Password"
                    value={password.current}
                    onChange={(e) =>
                      setPassword({ ...password, current: e.target.value })
                    }
                  />
                  <input
                    type="password"
                    className="input"
                    placeholder="New Password"
                    value={password.new}
                    onChange={(e) =>
                      setPassword({ ...password, new: e.target.value })
                    }
                  />
                </div>
              ) : null
            }
          />
        </div>

        {/* System Configuration */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 space-y-4">
          <h2 className="text-xl font-semibold">System Configuration</h2>

          <SettingSection
            title="Water Tariff Rates"
            description="Manage cost per unit for different zones."
            isEditing={!!editStates["Tariff"]}
            onToggle={() => toggleEdit("Tariff")}
            fields={
              editStates["Tariff"] && (
                <input
                  className="input"
                  value={tariffRate}
                  onChange={(e) => setTariffRate(e.target.value)}
                  placeholder="Cost per unit"
                />
              )
            }
          />

          <SettingSection
            title="Billing Cycle"
            description="Adjust how often users are billed."
            isEditing={!!editStates["Billing"]}
            onToggle={() => toggleEdit("Billing")}
            fields={
              editStates["Billing"] && (
                <select
                  className="input"
                  value={billingCycle}
                  onChange={(e) => setBillingCycle(e.target.value)}
                >
                  <option value="Monthly">Monthly</option>
                  <option value="Quarterly">Quarterly</option>
                  <option value="Annually">Annually</option>
                </select>
              )
            }
          />

          <SettingSection
            title="Penalty Settings"
            description="Set late payment fees."
            isEditing={!!editStates["Penalty"]}
            onToggle={() => toggleEdit("Penalty")}
            fields={
              editStates["Penalty"] && (
                <input
                  className="input"
                  value={penaltyFee}
                  onChange={(e) => setPenaltyFee(e.target.value)}
                  placeholder="Penalty Fee"
                />
              )
            }
          />
        </div>

        {/* Notification Settings */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 space-y-4">
          <h2 className="text-xl font-semibold">Notification Settings</h2>

          <SettingSection
            title="Email Alerts"
            description="Receive billing and usage emails."
            isEditing={!!editStates["Email"]}
            onToggle={() => toggleEdit("Email")}
            fields={
              editStates["Email"] && (
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={emailAlerts}
                    onChange={() => setEmailAlerts(!emailAlerts)}
                  />
                  Enable Email Alerts
                </label>
              )
            }
          />

          <SettingSection
            title="SMS Notifications"
            description="Get important updates via SMS."
            isEditing={!!editStates["SMS"]}
            onToggle={() => toggleEdit("SMS")}
            fields={
              editStates["SMS"] && (
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={smsNotifications}
                    onChange={() => setSmsNotifications(!smsNotifications)}
                  />
                  Enable SMS
                </label>
              )
            }
          />
        </div>

        {/* Payment Settings */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 space-y-4">
          <h2 className="text-xl font-semibold">Payment Settings</h2>

          <SettingSection
            title="Payment Gateway"
            description="Configure PayFast, SnapScan, etc."
            isEditing={!!editStates["Gateway"]}
            onToggle={() => toggleEdit("Gateway")}
            fields={
              editStates["Gateway"] && (
                <select
                  className="input"
                  value={paymentGateway}
                  onChange={(e) => setPaymentGateway(e.target.value)}
                >
                  <option value="PayFast">PayFast</option>
                  <option value="SnapScan">SnapScan</option>
                  <option value="Card">Card</option>
                </select>
              )
            }
          />
        </div>
      </div>
    </Layout>
  );
};

// Reusable setting section
interface SectionProps {
  title: string;
  description: string;
  isEditing: boolean;
  onToggle: () => void;
  fields?: React.ReactNode;
}

const SettingSection: React.FC<SectionProps> = ({
  title,
  description,
  isEditing,
  onToggle,
  fields,
}) => (
  <div className="space-y-2">
    <div className="flex items-start justify-between">
      <div>
        <h3 className="text-lg font-medium">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <button
        onClick={onToggle}
        className="min-w-[100px] px-4 py-2 text-sm rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition"
      >
        {isEditing ? "Save" : "Edit"}
      </button>
    </div>
    {fields && <div className="mt-2">{fields}</div>}
  </div>
);

// Utility input styling
const inputStyle = `
  w-full px-3 py-2 rounded-md bg-gray-100 dark:bg-gray-700 
  text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500
  placeholder-gray-500 dark:placeholder-gray-400
`;
const styleSheet = document.createElement("style");
styleSheet.innerHTML = `.input { ${inputStyle} }`;
document.head.appendChild(styleSheet);

export default Settings;
