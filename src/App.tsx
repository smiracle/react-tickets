import { useEffect, useState } from "react";
import Header from "./Header";
import FilterBar, { StatusFilter } from "./FilterBar";
import TicketColumn from "./TicketColumn";
import TicketForm from "./TicketForm";
import UndoToast from "./UndoToast";
import {
  COLUMNS,
  Ticket,
  deleteTicket,
  filterTickets,
  updateTicket,
} from "./Ticket";
import { loadTickets, saveTickets } from "./storage";
import "./css/styles.css";

function App() {
  const [tickets, setTickets] = useState<Ticket[]>(() => loadTickets());
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [isAddingTicket, setIsAddingTicket] = useState(false);
  const [editingTicket, setEditingTicket] = useState<Ticket | null>(null);
  const [deletedTicket, setDeletedTicket] = useState<Ticket | null>(null);

  useEffect(() => {
    saveTickets(tickets);
  }, [tickets]);

  useEffect(() => {
    if (!deletedTicket) {
      return;
    }
    const timeoutId = window.setTimeout(() => setDeletedTicket(null), 5000);
    return () => window.clearTimeout(timeoutId);
  }, [deletedTicket]);

  const visibleTickets = filterTickets(tickets, search, statusFilter);
  const isFiltered = search.trim() !== "" || statusFilter !== "All";

  const handleDelete = (ticketId: string) => {
    const ticket = tickets.find((item) => item.id === ticketId);
    if (!ticket) {
      return;
    }
    if (!window.confirm(`Delete "${ticket.name}"?`)) {
      return;
    }
    setDeletedTicket(ticket);
    setTickets(deleteTicket(tickets, ticketId));
  };

  const handleUndoDelete = () => {
    if (!deletedTicket) {
      return;
    }
    setTickets([...tickets, deletedTicket]);
    setDeletedTicket(null);
  };

  return (
    <div>
      <Header onAddTicket={() => setIsAddingTicket(true)} />
      <FilterBar
        search={search}
        statusFilter={statusFilter}
        onSearchChange={setSearch}
        onStatusFilterChange={setStatusFilter}
      />
      <div className="mainGrid">
        {COLUMNS.map((column) => (
          <TicketColumn
            key={column.status}
            column={column}
            tickets={visibleTickets}
            allTickets={tickets}
            setTickets={setTickets}
            onEdit={setEditingTicket}
            onDelete={handleDelete}
            isFiltered={isFiltered}
          />
        ))}
      </div>

      {isAddingTicket && (
        <TicketForm
          mode="add"
          onSave={(ticket) => setTickets([...tickets, ticket])}
          onClose={() => setIsAddingTicket(false)}
        />
      )}

      {editingTicket && (
        <TicketForm
          mode="edit"
          initialTicket={editingTicket}
          onSave={(ticket) => {
            setTickets(
              updateTicket(tickets, ticket.id, {
                name: ticket.name,
                description: ticket.description,
                status: ticket.status,
              })
            );
          }}
          onClose={() => setEditingTicket(null)}
        />
      )}

      {deletedTicket && (
        <UndoToast
          message={`Deleted "${deletedTicket.name}"`}
          onUndo={handleUndoDelete}
          onDismiss={() => setDeletedTicket(null)}
        />
      )}
    </div>
  );
}

export default App;
