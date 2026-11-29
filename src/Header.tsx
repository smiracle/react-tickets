import React from "react";

interface HeaderProps {
  onAddTicketButtonClick: () => void;
}
const Header: React.FC<HeaderProps> = (props) => {
  return (
    <div className="header">
      <div style={{ margin: "10px" }}>
        <h1>Steven's Tickets</h1>
        <h6 className="tagline">Now with drag n' drop</h6>
        <button onClick={props.onAddTicketButtonClick}>Add Ticket</button>
      </div>
    </div>
  );
};

export default Header;
