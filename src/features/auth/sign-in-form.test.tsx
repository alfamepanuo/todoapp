import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/server/auth/actions", () => ({ signInAction: vi.fn(), signUpAction: vi.fn() }));

import { SignInForm } from "./sign-in-form";

describe("SignInForm", () => {
  it("renders labelled controls and a submit button", () => {
    render(<SignInForm />);
    expect(screen.getByLabelText("Email")).toHaveAttribute("type", "email");
    expect(screen.getByLabelText("Password")).toHaveAttribute("type", "password");
    expect(screen.getByRole("button", { name: "Sign in" })).toBeEnabled();
  });
});
