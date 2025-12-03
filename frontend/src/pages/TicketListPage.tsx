import { useEffect, useState } from "react";
import { apiFetch } from "../api/client";

interface Ticket {
  id: string;
  title: string;
  description: string;
  status: string;
  containsSensitive: boolean;
  user: { email: string; fullName: string };
}

export function TicketListPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);

  useEffect(() => {
    apiFetch("/api/tickets")
      .then(setTickets)
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: "1rem 2rem" }}>
      <h1>Tickets</h1>
      <table>
        <thead>
        <tr>
          <th>Title</th>
          <th>Reporter</th>
          <th>Status</th>
          <th>Sensitive</th>
        </tr>
        </thead>
        <tbody>
        {tickets.map(t => (
          <tr key={t.id}>
            <td>{t.title}</td>
            <td>{t.user.email}</td>
            <td>{t.status}</td>
            <td>{t.containsSensitive ? "Yes" : "No"}</td>
          </tr>
        ))}
        </tbody>
      </table>
    </div>
  );
}
