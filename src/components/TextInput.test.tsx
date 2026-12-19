import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { TextInput } from "./TextInput";

function Harness({ icon }: { icon?: React.ReactNode }) {
  const [value, setValue] = useState("");
  return <TextInput label="Company" value={value} onChange={setValue} icon={icon} />;
}

describe("TextInput", () => {
  it("associates the label with the input", () => {
    render(<Harness />);
    expect(screen.getByLabelText("Company")).toBeInTheDocument();
  });

  it("only shows the clear button once there is text, and clears on click", () => {
    render(<Harness />);
    const input = screen.getByLabelText("Company");
    expect(screen.queryByRole("button", { name: /clear/i })).toBeNull();

    fireEvent.change(input, { target: { value: "Acme" } });
    fireEvent.click(screen.getByRole("button", { name: /clear/i }));

    expect(input).toHaveValue("");
    expect(input).toHaveFocus();
    expect(screen.queryByRole("button", { name: /clear/i })).toBeNull();
  });

  it("shows the consumer icon until there is text, then swaps it for clear", () => {
    render(<Harness icon={<svg data-testid="icon" />} />);
    expect(screen.getByTestId("icon")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Company"), {
      target: { value: "Acme" },
    });
    expect(screen.queryByTestId("icon")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /clear/i }));
    expect(screen.getByTestId("icon")).toBeInTheDocument();
  });
});
