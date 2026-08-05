import Button from "./Button";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

describe("The Button component", () => {
  it("should render children correctly", () => {
    render(<Button handleClick={() => {}}>Click here !</Button>);

    expect(screen.getByRole("button")).toHaveTextContent("Click here !");
  });

  it("should call handleClick fn on click", async () => {
    const fn = vi.fn();
    const user = userEvent.setup();
    render(<Button handleClick={fn}>Click here !</Button>);

    await user.click(screen.getByRole("button"));

    expect(fn).toHaveBeenCalled();
  });
});
