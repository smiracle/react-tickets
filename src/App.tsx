import React from "react";
import { useState } from "react";
import "./css/styles.css";

import Header from "./Header";
import TicketColumn from "./TicketColumn";
import Ticket from "./Ticket";
import AddTicketForm from "./AddTicketForm";
import { TicketStateNames, TicketStates } from "./TicketStates";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [tickets, setTickets] = useState([
    new Ticket(
      "Sample ticket name",
      "Sample ticket description",
      TicketStates[TicketStates.Todo]
    ),
  ]);
  const [isAddingTicket, setIsAddingTicket] = useState(false);
  const onAddTicketButtonClick = () => {
    setIsAddingTicket(!isAddingTicket);
  };
  const setTicketsFunc = (newTickets: Ticket[]) => {
    setTickets([...newTickets]);
  };

  return (
    <div>
      <Header onAddTicketButtonClick={onAddTicketButtonClick} />
      <div className="mainGrid">
        {Object.keys(TicketStates)
          .filter((key) => isNaN(Number(key)))
          .map((state, index) => {
            return (
              <TicketColumn
                key={index}
                columnName={TicketStateNames[index]}
                columnStatus={state}
                tickets={tickets}
                setTicketsFunc={setTicketsFunc}
              />
            );
          })}
        {isAddingTicket && (
          <AddTicketForm
            isAddingTicket={isAddingTicket}
            setIsAddingTicket={setIsAddingTicket}
            tickets={tickets}
            setTicketsFunc={setTicketsFunc}
          />
        )}
      </div>
    </div>
  );
}

export default App;
