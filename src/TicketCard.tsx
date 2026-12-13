import { DragEvent } from "react";
import TicketCardButton from "./TicketCardButton";
import ArrowLeft from "./svg/arrow_left.svg";
import ArrowRight from "./svg/arrow_right.svg";
import ArrowTop from "./svg/arrow_top.svg";
import Trash from "./svg/trash.svg";
import {
  Ticket,
  moveTicketLeft,
  moveTicketRight,
  moveTicketToTop,
} from "./Ticket";

type TicketCardProps = {
  ticket: Ticket;
  tickets: Ticket[];
  setTickets: (tickets: Ticket[]) => void;
  onDragStart: (event: DragEvent<HTMLDivElement>) => void;
  onEdit: (ticket: Ticket) => void;
  onDelete: (ticketId: string) => void;
};

function TicketCard({
  ticket,
  tickets,
  setTickets,
  onDragStart,
  onEdit,
  onDelete,
}: TicketCardProps) {
  return (
    <article
      className="ticket-card"
      id={ticket.id}
      draggable="true"
      onDragStart={onDragStart}
      tabIndex={0}
      aria-label={`Ticket: ${ticket.name}`}
    >
      <div className="ticket-heading">
        <button
          type="button"
          className="ticket-title-button"
          onClick={() => onEdit(ticket)}
        >
          {ticket.name}
        </button>
        <div className="ticket-buttons">
          <TicketCardButton
            onClick={() => setTickets(moveTicketToTop(tickets, ticket.id))}
            iconSrc={ArrowTop}
            alt="Move to top"
          />
          <TicketCardButton
            onClick={() => setTickets(moveTicketLeft(tickets, ticket.id))}
            iconSrc={ArrowLeft}
            alt="Move left"
          />
          <TicketCardButton
            onClick={() => setTickets(moveTicketRight(tickets, ticket.id))}
            iconSrc={ArrowRight}
            alt="Move right"
          />
          <TicketCardButton
            onClick={() => onDelete(ticket.id)}
            iconSrc={Trash}
            alt="Delete ticket"
          />
        </div>
      </div>
      {ticket.description && (
        <p className="card-description">{ticket.description}</p>
      )}
      <button
        type="button"
        className="edit-link"
        onClick={() => onEdit(ticket)}
      >
        Edit
      </button>
    </article>
  );
}

export default TicketCard;
