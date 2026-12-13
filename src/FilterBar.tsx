import { COLUMNS, TicketStatus } from "./Ticket";

export type StatusFilter = TicketStatus | "All";

type FilterBarProps = {
  search: string;
  statusFilter: StatusFilter;
  onSearchChange: (value: string) => void;
  onStatusFilterChange: (value: StatusFilter) => void;
};

function FilterBar({
  search,
  statusFilter,
  onSearchChange,
  onStatusFilterChange,
}: FilterBarProps) {
  return (
    <div className="filter-bar">
      <label className="visually-hidden" htmlFor="ticket-search">
        Search tickets
      </label>
      <input
        id="ticket-search"
        type="search"
        placeholder="Search by title or description..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
      <label className="visually-hidden" htmlFor="ticket-status-filter">
        Filter by status
      </label>
      <select
        id="ticket-status-filter"
        value={statusFilter}
        onChange={(event) =>
          onStatusFilterChange(event.target.value as StatusFilter)
        }
      >
        <option value="All">All statuses</option>
        {COLUMNS.map((column) => (
          <option key={column.status} value={column.status}>
            {column.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default FilterBar;
