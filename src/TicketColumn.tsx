import React from "react";
import TicketCard from "./TicketCard";
import Row from "react-bootstrap/Row";
import Container from "react-bootstrap/Container";
import Ticket from "./Ticket";

interface TicketColumnProps {
  columnStatus: string;
  columnName: string;
  tickets: Ticket[];
  setTicketsFunc: (tickets: Ticket[]) => void;
}
const TicketColumn: React.FC<TicketColumnProps> = (props) => {
  const [dragOver, setDragOver] = React.useState(false);
  const handleDragOverStart = () => setDragOver(true);
  const handleDragOverEnd = () => setDragOver(false);

  const handleDragStart = (event: React.DragEvent<HTMLDivElement>) => {
    event.dataTransfer.setData("text", event.currentTarget.id);
  };

  const enableDropping = (event: React.DragEvent<HTMLDivElement>) => {
    setDragOver(true);
    event.preventDefault();
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    const id = event.dataTransfer.getData("text");
    moveTicketToColumn(id, props.columnStatus);
    setDragOver(false);
  };

  function moveTicketToColumn(ticketId: string, column: string) {
    let newTicketList = props.tickets.filter((ticket) => {
      if (ticket.id === ticketId) {
        ticket.ticketState = column;
      }
      return ticket;
    });

    // Always send moved tickets to the bottom of the column
    newTicketList = props.tickets.sort((x) => {
      return x.id === ticketId ? 0 : -1;
    });

    props.setTicketsFunc(newTicketList);
  }

  return (
    <div
      className="ticket-column"
      onDragOver={enableDropping}
      onDrop={handleDrop}
      onDragEnter={handleDragOverStart}
      onDragLeave={handleDragOverEnd}
    >
      <Container style={dragOver ? { border: "1px dashed" } : {}}>
        <Row>
          <h4>{props.columnName}</h4>
          {props.tickets
            .filter((ticket) => {
              return ticket.ticketState === props.columnStatus;
            })
            .map((ticket, index) => {
              return (
                <TicketCard
                  key={index}
                  currentTicket={ticket}
                  tickets={props.tickets}
                  setTicketsFunc={props.setTicketsFunc}
                  handleDragStart={handleDragStart}
                />
              );
            })}
        </Row>
      </Container>
    </div>
  );
};

export default TicketColumn;
