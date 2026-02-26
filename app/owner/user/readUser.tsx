"use client";

import { useEffect, useState } from "react";
import { ITenant } from "@/app/types";
import { BASE_API_URL } from "@/global";
import { get } from "@/lib/api-brigde";
import { getCookie } from "@/lib/client-cookie";
import { toast } from "react-toastify";
import { ButtonPrimary } from "@/components/buttonComponent";

const ReadTenant = () => {
  const [tenants, setTenants] = useState<ITenant[]>([]);
  const [filteredTenants, setFilteredTenants] = useState<ITenant[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>("");

  const TOKEN = getCookie("token") || "";

  const fetchTenants = async () => {
    try {
      setLoading(true);
      // pastikan endpoint sesuai API kamu
      const url = `${BASE_API_URL}/user?role=society`;

      const { data } = await get(url, TOKEN);
      if (data?.status) {
        setTenants(data.data || []);
        setFilteredTenants(data.data || []);
      } else {
        toast(data?.message || "Failed to fetch tenants", {
          hideProgressBar: true,
          containerId: "toastTenant",
          type: "warning",
        });
      }
    } catch (error) {
      console.error(error);
      toast("Something went wrong", {
        hideProgressBar: true,
        containerId: "toastTenant",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTenants();
    const interval = setInterval(fetchTenants, 5000); // auto-refresh status tiap 5 detik
    return () => clearInterval(interval);
  }, []);

  // 🔍 Filter tenant berdasarkan nama
  useEffect(() => {
    const filtered = tenants.filter((t) =>
      t.tenant.name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredTenants(filtered);
  }, [search, tenants]);

  return (
    <div className="p-5">
      <div className="flex flex-col md:flex-row items-center justify-between mb-5 gap-3">
        <h2 className="text-2xl font-bold text-rose-400">Tenant List</h2>

        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Cari nama tenant..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
          />
          <ButtonPrimary onClick={fetchTenants}>Refresh</ButtonPrimary>
        </div>
      </div>

      {loading ? (
        <div className="text-gray-500">Loading tenants...</div>
      ) : filteredTenants.length === 0 ? (
        <div className="text-gray-500">No tenants found.</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTenants.map((item) => (
            <div
              key={item.tenant.id}
              className="border rounded-2xl p-4 shadow hover:shadow-lg transition"
            >
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
                  No Image
                </div>

                <div>
                  <p className="font-bold text-lg">{item.tenant.name}</p>
                  <p className="text-sm text-gray-500">{item.tenant.email}</p>
                  <p className="text-sm text-gray-500">{item.tenant.phone}</p>
                  <p className="text-sm text-gray-500 italic mt-1">
                    Kos: {item.kosName}
                  </p>

                  <p
                    className={`text-xs font-semibold mt-2 ${
                      item.status === "accept"
                        ? "text-green-600"
                        : item.status === "pending"
                        ? "text-yellow-500"
                        : "text-red-500"
                    }`}
                  >
                    Status: {item.status}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReadTenant;
