import { HttpException, UnauthorizedException } from "@nestjs/common";

const essais = new Map<string, number[]>();

export function limiter(ip: string) {
  const recents = (essais.get(ip) ?? []).filter((t) => Date.now() - t < 600_000);
  if (recents.length >= 5) throw new HttpException("Trop de demandes", 429);
  essais.set(ip, [...recents, Date.now()]);
}

export function verifierAdmin(token?: string) {
  if (!process.env.ADMIN_TOKEN || token !== process.env.ADMIN_TOKEN) throw new UnauthorizedException();
}
