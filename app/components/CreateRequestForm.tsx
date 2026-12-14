"use client";

import { FormEvent, useState } from "react";

export function CreateRequestForm() {
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    const formData = new FormData(e.currentTarget);
    const body = Object.fromEntries(formData.entries());

    const response = await fetch("/api/createRequest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    const result = await response.json();

    if (!response.ok) {
      setMessage(result.error ?? "Could not create the request.");
      return;
    }

    setMessage(result.result);
   // e.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit} >
      <label>
        Requester name
        <input name="requesterName" required />
      </label>
        <br/>
      <label>
        Equipment name
        <input name="equipmentName" required />
      </label>
        <br/>
      <label>
        Event
        <input name="event" required />
      </label>
        <br/>
      <label>
        Start date
        <input name="requestStartDate" type="date" required />
      </label>
        <br/>
      <label>
        End date
        <input name="requestEndDate" type="date" required />
      </label>
    <br/>
      <button type="submit">Create request</button>
      {message && <p>{message}</p>}
    </form>
  );
}
