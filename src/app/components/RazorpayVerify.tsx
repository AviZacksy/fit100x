"use client";

import { useState } from "react";

declare global {
  interface Window {
    Razorpay: {
      new (options: {
        key: string;
        amount: number;
        order_id: string;
        name: string;
        description: string;
        handler: (response: {
          razorpay_payment_id: string;
          razorpay_order_id: string;
          razorpay_signature: string;
        }) => void;
        prefill?: { name?: string; email?: string };
        theme?: { color: string };
      }): { open: () => void };
    };
  }
}

type Status = "idle" | "loading" | "success" | "failed" | "verified";

export default function RazorpayVerify() {
  const [amount, setAmount] = useState<string>("1");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");
  const [paymentId, setPaymentId] = useState<string>("");

  const loadRazorpayScript = (): Promise<void> => {
    return new Promise((resolve) => {
      if (typeof window !== "undefined" && window.Razorpay) {
        resolve();
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => resolve();
      document.body.appendChild(script);
    });
  };

  const handleVerify = async () => {
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: parseFloat(amount) || 1 }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("failed");
        setMessage(data.error || "Order create failed");
        return;
      }

      await loadRazorpayScript();

      const options = {
        key: data.keyId,
        amount: data.amount,
        order_id: data.orderId,
        name: "Payment Verification",
        description: "Verify via Razorpay",
        handler: async (response: {
          razorpay_payment_id: string;
          razorpay_order_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch("/api/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });
          const verifyData = await verifyRes.json();
          if (verifyData.verified) {
            setStatus("verified");
            setPaymentId(response.razorpay_payment_id);
            setMessage("Payment verified successfully!");
          } else {
            setStatus("failed");
            setMessage(verifyData.error || "Verification failed");
          }
        },
        theme: { color: "#0f766e" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
      setStatus("idle");
    } catch (e) {
      setStatus("failed");
      setMessage("Something went wrong. Try again.");
    }
  };

  return (
    <div className="w-full max-w-md space-y-6">
      {status === "idle" && (
        <>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-600">
              Amount (₹)
            </label>
            <input
              type="number"
              min="1"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 shadow-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              placeholder="1"
            />
          </div>
          <button
            onClick={handleVerify}
            className="w-full rounded-xl bg-teal-600 px-6 py-4 font-semibold text-white shadow-lg shadow-teal-600/30 transition hover:bg-teal-700 active:scale-[0.98]"
          >
            Verify with Razorpay
          </button>
        </>
      )}

      {status === "loading" && (
        <div className="flex flex-col items-center gap-3 py-4">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-teal-500 border-t-transparent" />
          <p className="text-slate-600">Opening Razorpay...</p>
        </div>
      )}

      {(status === "verified" || status === "success") && (
        <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-teal-500 text-2xl text-white">
            ✓
          </div>
          <h3 className="text-lg font-semibold text-teal-800">Verified!</h3>
          <p className="mt-1 text-slate-600">{message}</p>
          {paymentId && (
            <p className="mt-2 font-mono text-xs text-slate-500">ID: {paymentId}</p>
          )}
        </div>
      )}

      {status === "failed" && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-red-500 text-2xl text-white">
            ✕
          </div>
          <h3 className="text-lg font-semibold text-red-800">Verification failed</h3>
          <p className="mt-1 text-slate-600">{message}</p>
          <button
            onClick={() => { setStatus("idle"); setMessage(""); }}
            className="mt-4 rounded-lg bg-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-300"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  );
}
