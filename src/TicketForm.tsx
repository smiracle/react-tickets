import { FormEvent, useEffect, useRef, useState } from "react";
import { COLUMNS, Ticket, TicketStatus, createTicket } from "./Ticket";

type TicketFormProps = {
  mode: "add" | "edit";
  initialTicket?: Ticket;
  onSave: (ticket: Ticket) => void;
  onClose: () => void;
};

function TicketForm({ mode, initialTicket, onSave, onClose }: TicketFormProps) {
  const [name, setName] = useState(initialTicket?.name ?? "");
  const [description, setDescription] = useState(
    initialTicket?.description ?? ""
  );
  const [status, setStatus] = useState<TicketStatus>(
    initialTicket?.status ?? "Todo"
  );
  const [error, setError] = useState("");
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const title = name.trim();
    if (!title) {
      setError("Title is required.");
      titleRef.current?.focus();
      return;
    }

    if (mode === "edit" && initialTicket) {
      onSave({
        ...initialTicket,
        name: title,
        description: description.trim(),
        status,
      });
    } else {
      onSave(createTicket(title, description.trim(), status));
    }
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="add-form"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ticket-form-title"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="ticket-form-title">
          {mode === "edit" ? "Edit Ticket" : "Add Ticket"}
        </h2>
        <form className="add-form-input" onSubmit={handleSubmit}>
          <label className="field-label" htmlFor="ticket-title">
            Title
          </label>
          <input
            id="ticket-title"
            ref={titleRef}
            type="text"
            placeholder="Title"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (error) {
                setError("");
              }
            }}
            className="add-ticket-margin-bottom"
            maxLength={1000}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "ticket-title-error" : undefined}
          />
          {error && (
            <p id="ticket-title-error" className="form-error">
              {error}
            </p>
          )}

          <label className="field-label" htmlFor="ticket-description">
            Description
          </label>
          <textarea
            id="ticket-description"
            placeholder="Description"
            rows={4}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            maxLength={1000}
          />

          <label className="field-label" htmlFor="ticket-status">
            Status
          </label>
          <select
            id="ticket-status"
            name="status"
            value={status}
            onChange={(event) => setStatus(event.target.value as TicketStatus)}
            className="add-ticket-margin-bottom"
          >
            {COLUMNS.map((column) => (
              <option key={column.status} value={column.status}>
                {column.label}
              </option>
            ))}
          </select>

          <div className="inputBlock">
            <button type="submit">
              {mode === "edit" ? "Save Changes" : "Add Ticket"}
            </button>
            <button
              type="button"
              className="add-ticket-margin-left"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TicketForm;
