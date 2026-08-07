import Key from "./Key";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

describe("The Key component", () => {
  it("should render children correctly", () => {
    render(<Key handleClick={() => {}}>ㄓ</Key>);

    expect(screen.getByRole("button")).toHaveTextContent("ㄓ");
  });

  it("should call handleClick fn on click", async () => {
    const fn = vi.fn();
    const user = userEvent.setup();
    render(<Key handleClick={fn}>ㄓ</Key>);

    await user.click(screen.getByRole("button"));

    expect(fn).toHaveBeenCalled();
  });

  it("should disable button if disabled prop has value of true", () => {
    render(
      <Key handleClick={() => {}} disabled={true}>
        ㄓ
      </Key>,
    );

    expect(screen.getByRole("button")).toBeDisabled();
  });

  describe("it should render component with corresponding classes for given variant", () => {
    it("should render component with default style classes if no variant prop is given", () => {
      render(<Key handleClick={() => {}}>ㄓ</Key>);

      expect(screen.getByRole("button")).toHaveClass("bg-middle-purple");
      expect(screen.getByRole("button")).toHaveClass("text-white");
    });

    it("should render component with corresponding style classes if given variant is 'incorrect answer'", () => {
      render(
        <Key variant="incorrect answer" handleClick={() => {}}>
          ㄓ
        </Key>,
      );

      expect(screen.getByRole("button")).toHaveClass("bg-light-red");
      expect(screen.getByRole("button")).toHaveClass("text-dark-red");
    });

    it("should render component with corresponding style classes if given variant is 'correct answer'", () => {
      render(
        <Key variant="correct answer" handleClick={() => {}}>
          ㄓ
        </Key>,
      );

      expect(screen.getByRole("button")).toHaveClass("bg-light-green");
      expect(screen.getByRole("button")).toHaveClass("text-dark-green");
    });
  });
});
