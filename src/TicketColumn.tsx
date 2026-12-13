import { useState, DragEvent } from "react";
import TicketCard from "./TicketCard";
import { COLUMNS, Ticket, moveTicket } from "./Ticket";

type TicketColumnProps = {
  column: (typeof COLUMNS)[number];
  tickets: Ticket[];
  allTickets: Ticket[];
  setTickets: (tickets: Ticket[]) => void;
  onEdit: (ticket: Ticket) => void;
  onDelete: (ticketId: string) => void;
  isFiltered?: boolean;
};

function TicketColumn({
  column,
  tickets,
  allTickets,
  setTickets,
  onEdit,
  onDelete,
  isFiltered = false,
}: TicketColumnProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const columnTickets = tickets.filter(
    (ticket) => ticket.status === column.status
  );

  const handleDragStart = (event: DragEvent<HTMLDivElement>) => {
    event.dataTransfer.setData("text/plain", event.currentTarget.id);
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragOver(true);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const ticketId = event.dataTransfer.getData("text/plain");
    setTickets(moveTicket(allTickets, ticketId, column.status));
    setIsDragOver(false);
  };

  return (
    <section
      className={
        isDragOver ? "ticket-column ticket-column-drop" : "ticket-column"
      }
      aria-label={`${column.label} column`}
      onDragOver={handleDragOver}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
    >
      <h4>
        {column.label}{" "}
        <span className="column-count">({columnTickets.length})</span>
      </h4>

      {columnTickets.length === 0 ? (
        <p className="empty-column">
          {isFiltered ? "No matching tickets." : "No tickets here yet."}
        </p>
      ) : (
        columnTickets.map((ticket) => (
          <TicketCard
            key={ticket.id}
            ticket={ticket}
            tickets={allTickets}
            setTickets={setTickets}
            onDragStart={handleDragStart}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))
      )}
    </section>
  );
}

export default TicketColumn;
