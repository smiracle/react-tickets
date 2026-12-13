import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

beforeEach(() => {
  localStorage.clear();
});

test("adds a ticket from the form", async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole("button", { name: "Add Ticket" }));
  const dialog = screen.getByRole("dialog");
  await user.type(within(dialog).getByLabelText("Title"), "Interview prep");
  await user.type(
    within(dialog).getByLabelText("Description"),
    "Review notes"
  );
  await user.click(within(dialog).getByRole("button", { name: "Add Ticket" }));

  expect(screen.getByText("Interview prep")).toBeInTheDocument();
  expect(screen.getByText("Review notes")).toBeInTheDocument();
});

test("moves a ticket right into In Progress", async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole("button", { name: "Move right" }));

  const inProgress = screen.getByLabelText("In Progress column");
  expect(inProgress).toHaveTextContent("Sample ticket name");
});

test("deletes a ticket after confirmation and supports undo", async () => {
  const user = userEvent.setup();
  window.confirm = jest.fn(() => true);

  render(<App />);

  await user.click(screen.getByRole("button", { name: "Delete ticket" }));
  expect(screen.queryByText("Sample ticket name")).not.toBeInTheDocument();
  expect(screen.getByText(/Deleted "Sample ticket name"/)).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Undo" }));
  expect(screen.getByText("Sample ticket name")).toBeInTheDocument();
});
