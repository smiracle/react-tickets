type TicketCardButtonProps = {
  onClick: () => void;
  iconSrc: string;
  alt: string;
};

function TicketCardButton({ onClick, iconSrc, alt }: TicketCardButtonProps) {
  return (
    <button
      type="button"
      className="ticket-button"
      onClick={onClick}
      aria-label={alt}
    >
      <img src={iconSrc} className="card-button" alt="" height="32" width="32" />
    </button>
  );
}

export default TicketCardButton;
