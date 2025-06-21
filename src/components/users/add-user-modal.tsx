import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

interface AddUserModalProps {
  open: boolean;
  onClose: () => void;
}

const userTypes = ["Customer", "Admin", "Other"];
const genders = ["Male", "Female", "Other"];

export function AddUserModal({ open, onClose }: AddUserModalProps) {
  const [userType, setUserType] = useState<string>("");
  const [sendLoginEmail, setSendLoginEmail] = useState(true);
  const [form, setForm] = useState({
    fullName: "",
    gender: "",
    email: "",
    address: "",
    area: "",
    postalCode: "",
    phone: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    // TODO: Add user logic
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md w-full max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add User</DialogTitle>
          <DialogDescription>Select user type and fill in details.</DialogDescription>
        </DialogHeader>
        <div className="mb-4">
          <label className="block mb-1 font-medium">User Type</label>
          <Select value={userType} onValueChange={setUserType}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select type..." />
            </SelectTrigger>
            <SelectContent>
              {userTypes.map(type => (
                <SelectItem key={type} value={type}>{type}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {userType === "Customer" && (
          <form className="space-y-3">
            <div>
              <label className="block mb-1 font-medium">Full Name</label>
              <Input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Enter full name" />
            </div>
            <div>
              <label className="block mb-1 font-medium">Gender</label>
              <Select value={form.gender} onValueChange={val => setForm(f => ({ ...f, gender: val }))}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select gender..." />
                </SelectTrigger>
                <SelectContent>
                  {genders.map(g => (
                    <SelectItem key={g} value={g}>{g}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block mb-1 font-medium">Email</label>
              <Input name="email" value={form.email} onChange={handleChange} placeholder="Enter email" type="email" />
            </div>
            <div>
              <label className="block mb-1 font-medium">Address</label>
              <Input name="address" value={form.address} onChange={handleChange} placeholder="Enter address" />
            </div>
            <div>
              <label className="block mb-1 font-medium">Area</label>
              <Input name="area" value={form.area} onChange={handleChange} placeholder="Enter area" />
            </div>
            <div>
              <label className="block mb-1 font-medium">Postal Code</label>
              <Input name="postalCode" value={form.postalCode} onChange={handleChange} placeholder="Enter postal code" />
            </div>
            <div>
              <label className="block mb-1 font-medium">Phone Number</label>
              <Input name="phone" value={form.phone} onChange={handleChange} placeholder="Enter phone number" />
            </div>
            <div className="flex items-center gap-2 pt-2">
              <Checkbox id="send-login-email" checked={sendLoginEmail} onCheckedChange={checked => setSendLoginEmail(!!checked)} />
              <label htmlFor="send-login-email" className="text-sm cursor-pointer select-none">Send login instructions to this user's email</label>
            </div>
            <Button type="button" className="w-full mt-2" onClick={handleAdd}>
              Add
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
