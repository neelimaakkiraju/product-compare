import { bestIndexes, parseNumber } from "./compare";

test("parses numbers out of formatted strings", () => {
  expect(parseNumber("₹79,000")).toBe(79000);
  expect(parseNumber("20 hrs")).toBe(20);
  expect(parseNumber("172 g")).toBe(172);
  expect(parseNumber("—")).toBeNull();
});

test("lowest price wins", () => {
  expect(bestIndexes("Price", ["₹79,000", "₹74,900", "₹59,990"])).toEqual([2]);
});

test("highest battery wins and ties are all marked", () => {
  expect(bestIndexes("Battery", ["22 hrs", "20 hrs", "22 hrs"])).toEqual([0, 2]);
});

test("neutral rows and fully tied rows have no winner", () => {
  expect(bestIndexes("Camera", ["12 MP", "50 MP"])).toEqual([]);
  expect(bestIndexes("Storage", ["128 GB", "128 GB"])).toEqual([]);
});
