type HeaderProps = {
  onAddTicket: () => void;
};

function Header({ onAddTicket }: HeaderProps) {
  return (
    <header className="header">
      <div>
        <h1>Steven's Tickets</h1>
        <p className="tagline">Kanban board with drag and drop</p>
        <button type="button" onClick={onAddTicket}>
          Add Ticket
        </button>
      </div>
    </header>
  );
}

export default Header;
