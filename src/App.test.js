import { render, screen, fireEvent, within } from "@testing-library/react";
import App from "./App";

beforeEach(() => localStorage.clear());

beforeAll(() => {
  window.matchMedia =
    window.matchMedia ||
    (() => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
  Element.prototype.scrollIntoView = () => {};
});

test("renders the catalogue and filters by search", () => {
  render(<App />);
  expect(screen.getAllByRole("button", { name: /add .* to comparison/i }).length).toBeGreaterThan(3);
  fireEvent.change(screen.getByLabelText(/search products/i), { target: { value: "pixel" } });
  expect(screen.getAllByRole("button", { name: /add .* to comparison/i })).toHaveLength(1);
});

test("selecting two products reveals the comparison table", () => {
  render(<App />);
  const add = screen.getAllByRole("button", { name: /add .* to comparison/i });
  fireEvent.click(add[0]);
  expect(screen.queryByRole("table")).not.toBeInTheDocument();
  fireEvent.click(screen.getAllByRole("button", { name: /add .* to comparison/i })[0]);
  const table = screen.getByRole("table");
  expect(within(table).getByRole("rowheader", { name: /price/i })).toBeInTheDocument();
});

test("the 4th product is rejected with a notice instead of an alert", () => {
  render(<App />);
  for (let i = 0; i < 3; i += 1) {
    fireEvent.click(screen.getAllByRole("button", { name: /add .* to comparison/i })[0]);
  }
  fireEvent.click(screen.getAllByRole("button", { name: /add .* to comparison/i })[0]);
  expect(screen.getByRole("status")).toHaveTextContent(/up to 3 products/i);
});

test("corrupt saved state does not crash the app", () => {
  localStorage.setItem("compare-ids", "{oops");
  render(<App />);
  expect(screen.getByLabelText(/search products/i)).toBeInTheDocument();
});
