import type { Permission, User } from "@analysisace/core";

export type NavKey =
  | "home"
  | "companies"
  | "invest"
  | "markets"
  | "shariah"
  | "rates"
  | "events"
  | "macro"
  | "regime"
  | "personal"
  | "firm"
  | "admin";

export interface NavItem {
  /** Message key under `nav`. */
  key: NavKey;
  href: string;
  /** A group shown as a dropdown (desktop) or a labelled list (phone menu). */
  children?: NavItem[];
}

/** Permissions that open at least one screen of the admin area. */
export const ADMIN_PERMISSIONS: readonly Permission[] = [
  "USERS_MANAGE",
  "DATA_REVIEW",
  "CONTENT_PUBLISH",
  "SHARIAH_OVERRIDE",
  "CONFIG_MANAGE",
  "AUDIT_VIEW",
  "FIRMS_MANAGE",
];

/** The stock tools (F1 to F8) and the company list, grouped under one menu item so the menu bar stays short. */
export const MARKET_ITEMS: NavItem[] = [
  { key: "shariah", href: "/shariah" },
  { key: "rates", href: "/rates" },
  { key: "events", href: "/events" },
  { key: "macro", href: "/macro" },
  { key: "regime", href: "/regime" },
  { key: "companies", href: "/companies" },
];

/**
 * Main menu for a visitor. Entries for pages that need an account (My money, Firm, Admin)
 * appear only once signed in; the admin entry only for people who may use it.
 * `hasFirm`: the person has a seat in a firm and firm features are on (F9, D30).
 */
export function navItems(user: User | null, hasFirm = false): NavItem[] {
  const items: NavItem[] = [{ key: "home", href: "/" }];
  // Personal finance (F12 to F26) is the product, but every page of it needs an account.
  if (user) items.push({ key: "personal", href: "/personal" });
  items.push(
    // Public guide to Shariah and alternative options (F25, F26), open to everyone.
    { key: "invest", href: "/invest" },
    { key: "markets", href: "/shariah", children: MARKET_ITEMS },
  );
  if (user && hasFirm) items.push({ key: "firm", href: "/firm" });
  if (user?.permissions.some((p) => ADMIN_PERMISSIONS.includes(p))) {
    items.push({ key: "admin", href: "/admin" });
  }
  return items;
}

/** True when `pathname` (without locale prefix) is `href` or a page under it. */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** True when the item or one of its children is the current page. */
export function isActiveItem(pathname: string, item: NavItem): boolean {
  if (item.children) return item.children.some((child) => isActivePath(pathname, child.href));
  return isActivePath(pathname, item.href);
}
