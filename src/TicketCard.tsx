import React from "react";
import TicketCardButton from "./TicketCardButton";
import ArrowLeft from "./svg/arrow_left.svg";
import ArrowRight from "./svg/arrow_right.svg";
import ArrowTop from "./svg/arrow_top.svg";
import Trash from "./svg/trash.svg";
import Col from "react-bootstrap/Col";
import Ticket from "./Ticket";
import { TicketStates } from "./TicketStates";

interface TicketCardProps {
  currentTicket: Ticket;
  tickets: Ticket[];
  setTicketsFunc: (ticket: Ticket[]) => void;
  handleDragStart: (event: React.DragEvent<HTMLDivElement>) => void;
}

const TicketCard: React.FC<TicketCardProps> = (props) => {
  function upOnClick() {
    const newTicketList = props.tickets.sort((x) => {
      return x.id === props.currentTicket.id ? -1 : 0;
    });
    props.setTicketsFunc(newTicketList);
  }
  
  function leftOnClick() {
    let newTicketList = props.tickets.filter((ticket) => {
      if (ticket.id === props.currentTicket.id) {
        if (ticket.ticketState === TicketStates[TicketStates.InProgress]) {
          ticket.ticketState = TicketStates[TicketStates.Todo];
        } else if (ticket.ticketState === TicketStates[TicketStates.Done]) {
          ticket.ticketState = TicketStates[TicketStates.InProgress];
        }
      }
      return ticket;
    });

    // Always send moved tickets to the bottom of the column
    newTicketList = props.tickets.sort((x) => {
      return x.id === props.currentTicket.id ? 0 : -1;
    });

    props.setTicketsFunc(newTicketList);
  }

  function rightOnClick() {
    let newTicketList = props.tickets.map((ticket) => {
      if (ticket.id === props.currentTicket.id) {
        if (ticket.ticketState === TicketStates[TicketStates.Todo]) {
          ticket.ticketState = TicketStates[TicketStates.InProgress];
        } else if (
          ticket.ticketState === TicketStates[TicketStates.InProgress]
        ) {
          ticket.ticketState = TicketStates[TicketStates.Done];
        }
      }
      return ticket;
    });
    // Always send moved tickets to the bottom of the column
    newTicketList = props.tickets.sort((x) => {
      return x.id === props.currentTicket.id ? 0 : -1;
    });
    props.setTicketsFunc(newTicketList);
  }

  function deleteOnClick() {
    const newTicketList = props.tickets.filter((item) => {
      if (item.id !== props.currentTicket.id) {
        return item;
      }
      return null;
    });
    props.setTicketsFunc(newTicketList);
  }

  return (
    <Col
      draggable="true"
      onDragStart={props.handleDragStart}
      id={props.currentTicket.id}
      xl={12}
    >
      <div className="ticket-card" key={props.currentTicket.id}>
        <div className="ticket-heading">
          <p className="ticket-title">
            {props.currentTicket.name && props.currentTicket.name}
          </p>
          <div className="ticket-buttons">
            <TicketCardButton
              onClick={upOnClick}
              iconSrc={ArrowTop}
              alt="top"
            />
            <TicketCardButton
              onClick={leftOnClick}
              iconSrc={ArrowLeft}
              alt="leftButton"
            />
            <TicketCardButton
              onClick={rightOnClick}
              iconSrc={ArrowRight}
              alt="rightButton"
            />
            <TicketCardButton
              onClick={deleteOnClick}
              iconSrc={Trash}
              alt="deleteButton"
            />
          </div>
        </div>
        <p className="card-description">{props.currentTicket.description}</p>
      </div>
    </Col>
  );
};
export default TicketCard;
