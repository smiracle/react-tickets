import { v4 as uuidv4 } from "uuid";

class Ticket {
  id: string;
  name: string;
  description: string;
  ticketState: string;

  constructor(name: string, description: string, ticketState: string) {
    this.id = uuidv4();
    this.name = name;
    this.description = description;
    this.ticketState = ticketState;
  }
}

export default Ticket;
