"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { Trash2, Plus } from "lucide-react";

interface BillItem {
  description: string;
  amount: number;
}

export default function NewBill() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [patients, setPatients] = useState<any[]>([]);
  const [items, setItems] = useState<BillItem[]>([
    { description: "", amount: 0 },
  ]);
  const [discount, setDiscount] = useState(0);
  const [tax, setTax] = useState(0);

  useEffect(() => {
    fetch("/api/patients")
      .then((r) => r.json())
      .then((d) => setPatients(d.patients || []));
  }, []);

  const total = items.reduce((sum, item) => sum + (item.amount || 0), 0);
  const grandTotal = total - discount + tax;

  function addItem() {
    setItems([...items, { description: "", amount: 0 }]);
  }

  function removeItem(index: number) {
    setItems(items.filter((_, i) => i !== index));
  }

  function updateItem(index: number, field: keyof BillItem, value: string | number) {
    const updated = [...items];
    if (field === "amount") {
      updated[index][field] = Number(value);
    } else {
      updated[index][field] = value as string;
    }
    setItems(updated);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/billing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: Number(formData.get("patientId")),
          items: items.filter((i) => i.description && i.amount > 0),
          discount,
          tax,
        }),
      });

      if (res.ok) {
        router.push("/billing");
      }
    } catch (error) {
      console.error("Failed to create bill:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Generate New Bill</h1>
      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label htmlFor="patientId">Patient *</Label>
            <select
              name="patientId"
              id="patientId"
              required
              className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
            >
              <option value="">Select Patient</option>
              {patients.map((p: any) => (
                <option key={p.id} value={p.id}>
                  {p.first_name} {p.last_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <Label>Bill Items *</Label>
              <Button type="button" variant="outline" size="sm" onClick={addItem}>
                <Plus className="h-4 w-4 mr-1" /> Add Item
              </Button>
            </div>
            <div className="space-y-3">
              {items.map((item, index) => (
                <div key={index} className="flex gap-3 items-end">
                  <div className="flex-1">
                    {index === 0 && (
                      <span className="text-xs text-gray-500">Description</span>
                    )}
                    <Input
                      placeholder="e.g. Consultation Fee"
                      value={item.description}
                      onChange={(e) =>
                        updateItem(index, "description", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div className="w-32">
                    {index === 0 && (
                      <span className="text-xs text-gray-500">Amount (&#8377;)</span>
                    )}
                    <Input
                      type="number"
                      placeholder="0"
                      value={item.amount || ""}
                      onChange={(e) =>
                        updateItem(index, "amount", e.target.value)
                      }
                      required
                      min={0}
                    />
                  </div>
                  {items.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeItem(index)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Discount (&#8377;)</Label>
              <Input
                type="number"
                value={discount || ""}
                onChange={(e) => setDiscount(Number(e.target.value))}
                min={0}
              />
            </div>
            <div>
              <Label>Tax (&#8377;)</Label>
              <Input
                type="number"
                value={tax || ""}
                onChange={(e) => setTax(Number(e.target.value))}
                min={0}
              />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span>&#8377;{total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Discount</span>
              <span className="text-red-500">-&#8377;{discount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Tax</span>
              <span>+&#8377;{tax.toFixed(2)}</span>
            </div>
            <div className="border-t pt-2 flex justify-between font-bold text-lg">
              <span>Grand Total</span>
              <span>&#8377;{grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Generating..." : "Generate Bill"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
