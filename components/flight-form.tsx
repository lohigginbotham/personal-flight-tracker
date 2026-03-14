"use client";

export default function FlightForm() {
  return (
    <div>
      <h1>Flight Form</h1>
      <form onSubmit={saveFlightDetails}>
        <input type="text" placeholder="Flight number" name="flightNumber" />
        <input type="text" placeholder="Departure airport" />
        <button type="submit">Submit!</button>
      </form>
    </div>
  );
}

function saveFlightDetails(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault(); // Prevents page reload, remove after testing
  // Access form data, e.g.:
  const formData = new FormData(event.currentTarget);
  const flightNumber = formData.get("flightNumber");
  console.log("Flight Number:", flightNumber);
  // Add your logic here, such as sending data to an API
  // Example:
  // fetch("/api/flights", { method: "POST", body: formData });
}