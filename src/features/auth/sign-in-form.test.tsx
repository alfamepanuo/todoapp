import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

const signInAction = vi.hoisted(() => vi.fn());
vi.mock("@/server/auth/actions", () => ({ signInAction, signUpAction: vi.fn() }));

import { SignInForm } from "./sign-in-form";

describe("SignInForm", () => {
  it("renders labelled controls and a submit button", () => {
    render(<SignInForm />);
    expect(screen.getByLabelText("Email")).toHaveAttribute("type", "email");
    expect(screen.getByLabelText("Password")).toHaveAttribute("type", "password");
    expect(screen.getByRole("button", { name: "Sign in" })).toBeEnabled();
  });

  it("keeps the entered values and shows the reason after a failed submission", async () => {
    signInAction.mockResolvedValue({
      ok: false,
      error: { code: "unauthenticated", message: "Wrong email or password" },
    });
    const user = userEvent.setup();
    render(<SignInForm />);
    await user.type(screen.getByLabelText("Email"), "ann@example.com");
    await user.type(screen.getByLabelText("Password"), "wrongpass");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Wrong email or password");
    expect(screen.getByLabelText("Email")).toHaveValue("ann@example.com");
    expect(screen.getByLabelText("Password")).toHaveValue("wrongpass");
  });
});
