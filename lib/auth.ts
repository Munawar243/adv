import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { cookies } from "next/headers"
import type { JWTPayload, UserRole } from "./types"

const JWT_SECRET = process.env.JWT_SECRET || "adwexy-tech-secret-key-change-in-production"
const JWT_EXPIRES_IN = "7d"

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export function generateToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN })
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload
  } catch {
    return null
  }
}

export async function getSession(): Promise<JWTPayload | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get("auth_token")?.value
  
  if (!token) return null
  
  return verifyToken(token)
}

export async function setSession(payload: JWTPayload): Promise<void> {
  const token = generateToken(payload)
  const cookieStore = await cookies()
  
  cookieStore.set("auth_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  })
}

export async function clearSession(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete("auth_token")
}

export function hasPermission(userRole: UserRole, requiredRoles: UserRole[]): boolean {
  return requiredRoles.includes(userRole)
}

export const ROLE_PERMISSIONS = {
  ADMIN: ["ADMIN", "MANAGER", "SALES", "USER"] as UserRole[],
  MANAGER: ["MANAGER", "SALES", "USER"] as UserRole[],
  SALES: ["SALES", "USER"] as UserRole[],
  USER: ["USER"] as UserRole[],
}
