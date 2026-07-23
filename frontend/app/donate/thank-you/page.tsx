"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "@/lib/api";

interface Donation {
  status: "PENDING" | "SUCCESSFUL" | "FAILED" | "CANCELLED";
  amount: number;
  currency: string;
}

function ThankYouContent() {
  const searchParams = useSearchParams();
  const txRef = searchParams.get("tx_ref");
  const [donation, setDonation] = useState<Donation | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!txRef) {
      setLoading(false);
      return;
    }
    api.get<Donation>(`/api/donations/verify/${txRef}`)
      .then(setDonation)
      .catch(() => setDonation(null))
      .finally(() => setLoading(false));
  }, [txRef]);

  return (
    <div className="container-hfi py-24 max-w-lg text-center">
      {loading ? (
        <p className="text-gray-500">Confirming your donation…</p>
      ) : donation?.status === "SUCCESSFUL" ? (
        <div className="card-hfi p-10">
          <p className="text-5xl mb-4">🎉</p>
          <h1 className="font-display text-2xl font-semibold text-hfi-green-700 mb-2">Thank you for your generosity!</h1>
          <p className="text-gray-600">
            Your gift of {donation.currency} {donation.amount} helps us reach more young people with life-changing
            health education. A receipt has been sent to your email.
          </p>
        </div>
      ) : (
        <div className="card-hfi p-10">
          <h1 className="font-display text-2xl font-semibold text-hfi-orange-500 mb-2">We couldn&apos;t confirm this donation</h1>
          <p className="text-gray-600">
            If you completed checkout, this may just be a delay — please check your email for confirmation, or
            contact us if you believe this is an error.
          </p>
        </div>
      )}
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={<div className="container-hfi py-24 max-w-lg text-center text-gray-500">Confirming your donation…</div>}>
      <ThankYouContent />
    </Suspense>
  );
}
