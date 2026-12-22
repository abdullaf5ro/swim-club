import { Suspense } from "react";
import BookingView from "@/components/BookingView";

// The gateway sends the customer back here with ?result=... in the address.
// That text is ignored on purpose: anyone can type it. The status comes from the database only.
async function Booking({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <BookingView id={id} />;
}

export default function BookingPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="phone" />}>
      <Booking params={params} />
    </Suspense>
  );
}
