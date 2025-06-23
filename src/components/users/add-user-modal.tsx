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
import { API_ENDPOINTS } from "@/lib/utils";
import axios from "axios";

interface AddUserModalProps {
  open: boolean;
  onClose: () => void;
}

const userTypes = ["Customer", "Admin", "Other"];
const genders = ["Male", "Female", "Other"];

export function AddUserModal({ open, onClose }: AddUserModalProps) {
  const [userType, setUserType] = useState<string>("");
  const [sendLoginEmail, setSendLoginEmail] = useState(true);
  const [loading, setLoading] = useState(false); // State for loading
  const [form, setForm] = useState({
    fullName: "",
    gender: "",
    email: "",
    address: "",
    area: "",
    postalCode: "",
    phone: "",
    nationalId: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = async () => {
    setLoading(true); // Set loading to true
    try {
      const token = localStorage.getItem("authToken"); // Retrieve token from localStorage
      console.log("Retrieved token:", token); // Debugging log
      if (!token) {
        alert("Authorization token is missing. Please log in again."); // User-friendly error message
        throw new Error("Authorization token is missing");
      }

      const response = await axios.post(
        API_ENDPOINTS.ADD_CUSTOMER,
        {
          full_name: form.fullName,
          email: form.email,
          phone: form.phone,
          address: form.address,
          national_id: form.nationalId,
          area: form.area,
          postal_code: form.postalCode,
          gender: form.gender,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Customer added successfully:", response.data);
      onClose();
      window.dispatchEvent(new Event("userAdded")); // Dispatch event to notify user table
      setForm({
        fullName: "",
        gender: "",
        email: "",
        address: "",
        area: "",
        postalCode: "",
        phone: "",
        nationalId: "",
      }); // Clear the form after successful addition
    } catch (error) {
      console.error("Error adding customer:", error);
      alert("Failed to add customer. Please try again.");
    } finally {
      setLoading(false); // Set loading to false
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold text-gray-800 dark:text-gray-100">Add New User</DialogTitle>
          <DialogDescription className="text-sm text-gray-500 dark:text-gray-400">Fill in the details below to add a new user.</DialogDescription>
        </DialogHeader>
        <div className="mb-6">
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">User Type</label>
          <Select value={userType} onValueChange={setUserType}>
            <SelectTrigger className="w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring focus:ring-blue-500">
              <SelectValue placeholder="Select user type..." />
            </SelectTrigger>
            <SelectContent>
              {userTypes.map(type => (
                <SelectItem key={type} value={type}>{type}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {userType === "Customer" && (
          <form className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
              <Input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Enter full name" className="w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100" />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Gender</label>
              <Select value={form.gender} onValueChange={val => setForm(f => ({ ...f, gender: val }))}>
                <SelectTrigger className="w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring focus:ring-blue-500">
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
              <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
              <Input name="email" value={form.email} onChange={handleChange} placeholder="Enter email" type="email" className="w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100" />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Address</label>
              <Input name="address" value={form.address} onChange={handleChange} placeholder="Enter address" className="w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100" />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Area</label>
              <Input name="area" value={form.area} onChange={handleChange} placeholder="Enter area" className="w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100" />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Postal Code</label>
              <Input name="postalCode" value={form.postalCode} onChange={handleChange} placeholder="Enter postal code" className="w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100" />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Phone Number</label>
              <Input name="phone" value={form.phone} onChange={handleChange} placeholder="Enter phone number" className="w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100" />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">National ID</label>
              <Input name="nationalId" value={form.nationalId} onChange={handleChange} placeholder="Enter national ID" className="w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100" />
            </div>
            <div className="col-span-2 flex items-center gap-3 pt-4">
              <Checkbox id="send-login-email" checked={sendLoginEmail} onCheckedChange={checked => setSendLoginEmail(!!checked)} />
              <label htmlFor="send-login-email" className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer select-none">Send login instructions to this user's email</label>
            </div>
            <div className="col-span-2">
              <Button type="button" className="w-full mt-4 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600" onClick={handleAdd} disabled={loading}>
                {loading ? "Adding User..." : "Add User"}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
