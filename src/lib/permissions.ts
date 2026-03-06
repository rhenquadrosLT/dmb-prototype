import { Role } from "@/types/domain";

export function canEditTemplates(role: Role) {
  return role === "super_admin" || role === "brand_corporate";
}

export function canPublishAll(role: Role) {
  return role === "super_admin" || role === "brand_corporate";
}

export function canSeeIntegrations(role: Role) {
  return role === "super_admin" || role === "brand_it" || role === "brand_corporate";
}
