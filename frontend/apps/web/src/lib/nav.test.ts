import type { User } from "@analysisace/core";
import { describe, expect, it } from "vitest";

import { navItems } from "./nav";

const keys = (user: User | null, hasFirm = false) => navItems(user, hasFirm).map((item) => item.key);

const member = {
  id: "u1",
  email: "member@example.com",
  full_name: "Member",
  locale: "en",
  role: "USER",
  is_active: true,
  consents: {},
  created_at: "2026-01-01T00:00:00Z",
  last_login_at: null,
  email_verified_at: null,
  permissions: [],
} as unknown as User;

describe("navItems", () => {
  it("shows a signed-out visitor only the public pages, including the investment guide (F25, F26)", () => {
    expect(keys(null)).toEqual(["home", "invest", "markets"]);
  });

  it("adds My money (F12) once signed in", () => {
    expect(keys(member)).toEqual(["home", "personal", "invest", "markets"]);
  });

  it("adds Firm (F9) and Admin only for people who may use them", () => {
    const admin = { ...member, permissions: ["AUDIT_VIEW"] } as User;
    expect(keys(admin, true)).toEqual(["home", "personal", "invest", "markets", "firm", "admin"]);
    expect(keys(null, true)).not.toContain("firm");
  });

  it("lists Companies inside Stock tools, not as its own entry", () => {
    const markets = navItems(null).find((item) => item.key === "markets");
    expect(markets?.children?.map((child) => child.key)).toContain("companies");
  });
});
