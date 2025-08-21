import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useState } from 'react';


export default function Bookings() {

  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [name, setname] = useState<string>("");
  const [emailAddress, setEmailAddress] = useState<string>("");
  const [daytimePhoneNumber, setDaytimePhoneNumber] = useState<string>("");
  const [mobileNumber, setMobileNumber] = useState<string>("");
  const [postalAddress, setPostalAddress] = useState<string>("");
  const [homeAddress, setHomeAddress] = useState<string>("");

  const router = useRouter();
  const { id } = router.query;

  const submitBooking = async () => {
    try {
      fetch("http://localhost:3001/api/create-booking", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ startDate, endDate, name, emailAddress, daytimePhoneNumber, mobileNumber, postalAddress, homeAddress, id })
      });
    } catch (error) {
      console.error("Failed to submit booking", error);
    }
    router.push("/bookings/confirmation");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitBooking();
  };
  
  return (
    <div className="booking-container">
      <Link href="/" className="back-link">← Back</Link>
      <h1 className="page-title">New Booking</h1>
      <p className="booking-id">Booking for listing ID: {id}</p>

      <form onSubmit={handleSubmit} className="booking-form">
        <h2>Booking Details</h2>
        <label htmlFor="startDate">Start Date:</label>
        <input type="date" id="startDate" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />

        <label htmlFor="endDate">End Date:</label>
        <input type="date" id="endDate" value={endDate} onChange={(e) => setEndDate(e.target.value)} required />

        <h2>Your Details</h2>
        <label htmlFor="name">Client Name:</label>
        <input type="text" id="name" value={name} onChange={(e) => setname(e.target.value)} required />

        <label htmlFor="emailAddress">Email Address:</label>
        <input type="email" id="emailAddress" value={emailAddress} onChange={(e) => setEmailAddress(e.target.value)} required />

        <label htmlFor="daytimePhoneNumber">Daytime Phone Number:</label>
        <input type="tel" id="daytimePhoneNumber" value={daytimePhoneNumber} onChange={(e) => setDaytimePhoneNumber(e.target.value)} />

        <label htmlFor="mobileNumber">Mobile Number:</label>
        <input type="tel" id="mobileNumber" value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} required />

        <label htmlFor="postalAddress">Postal Address:</label>
        <textarea id="postalAddress" value={postalAddress} onChange={(e) => setPostalAddress(e.target.value)}></textarea>

        <label htmlFor="homeAddress">Home Address:</label>
        <textarea id="homeAddress" value={homeAddress} onChange={(e) => setHomeAddress(e.target.value)} required></textarea>

        <button type="submit">Submit Booking</button>
      </form>
    </div>
  );
};
