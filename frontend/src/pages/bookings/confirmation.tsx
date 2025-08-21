import Link from "next/link";

export default function Confirmation() {
  return (
    <div className="confirmation-container">
      <h1>Booking Confirmed</h1>
      <p>Your booking has been successfully submitted.</p>
      <Link href="/" className="back-link">← Back to Home Page</Link>
    </div>
  );
}
