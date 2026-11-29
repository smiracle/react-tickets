import React, { useState, MouseEvent } from "react";
import { TicketStates } from "./TicketStates";
import Ticket from "./Ticket";

interface AddTicketFormProps {
  isAddingTicket: boolean;
  setIsAddingTicket: (isAddingTicket: boolean) => void;
  tickets: Ticket[];
  setTicketsFunc: (ticket: Ticket[]) => void;
}

const AddTicketForm: React.FC<AddTicketFormProps> = (props) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [ticketStatus, setTicketStatus] = useState(
    TicketStates[TicketStates.Todo]
  );

  const handleSubmit = (e: MouseEvent) => {
    e.preventDefault();
    let newTicket = new Ticket(name, description, ticketStatus);
    props.setTicketsFunc([...props.tickets, newTicket]);
    props.setIsAddingTicket(!props.isAddingTicket);
  };

  const handleCancel = (e: MouseEvent) => {
    e.preventDefault();
    props.setIsAddingTicket(!props.isAddingTicket);
  };

  return (
    <div className="add-form">
      <h2>Add Ticket</h2>
      <div className="add-form-input">
        <input
          type="text"
          placeholder="Title"
          onChange={(e) => setName(e.target.value)}
          className="add-ticket-margin-bottom"
          maxLength={1000}
        />
        <textarea
          placeholder="Description"
          rows={4}
          cols={40}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={1000}
        />
        <select
          name="status"
          id="status"
          onChange={(e) => {
            setTicketStatus(TicketStates[Number(e.target.value)]);
          }}
          className="add-ticket-margin-bottom"
        >
          <option value={TicketStates.Todo}>Todo</option>
          <option value={TicketStates.InProgress}>In-Progress</option>
          <option value={TicketStates.Done}>Done</option>
        </select>
        <div className="inputBlock">
          <button onClick={(e) => handleSubmit(e)}>Add Ticket</button>
          <button
            className="add-ticket-margin-left"
            onClick={(e) => handleCancel(e)}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
export default AddTicketForm;
