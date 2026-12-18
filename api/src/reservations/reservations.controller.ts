import { BadRequestException, Body, ConflictException, Controller, Get, Headers, Ip, NotFoundException, Param, Patch, Post, Query, ServiceUnavailableException } from "@nestjs/common";
import { randomBytes } from "crypto";
import { db } from "../common/database";
import { limiter, verifierAdmin } from "../common/utils";
import { Depart, Paiement, Reservation } from "../dto";

const DEPARTS = `SELECT d.*, d.places - COALESCE((SELECT SUM(r.personnes) FROM reservations r WHERE r.departId = d.id
  AND (r.statut = 'payee' OR (r.statut = 'en_attente' AND r.expireLe > unixepoch()))), 0) AS libres FROM departs d`;

function trouver(id: string): any {
  const r: any = db.prepare("SELECT r.*, d.destination, d.date FROM reservations r JOIN departs d ON d.id = r.departId WHERE r.id = ?").get(id);
  if (!r) throw new NotFoundException();
  if (r.statut === "en_attente" && r.expireLe <= Date.now() / 1000) r.statut = "expiree";
  const { telephone, ...publique } = r;
  return publique;
}

@Controller()
export class ReservationsController {
  @Get("departs")
  departs(@Query("destination") destination = "") {
    return db.prepare(`${DEPARTS} WHERE d.destination = ? AND d.date > date('now') ORDER BY d.date`).all(destination);
  }

  @Post("reservations")
  reserver(@Body() r: Reservation, @Ip() ip: string) {
    limiter("r" + ip);
    const d: any = db.prepare(`${DEPARTS} WHERE d.id = ? AND d.date > date('now')`).get(r.departId);
    if (!d) throw new BadRequestException("Départ indisponible");
    if (r.personnes > d.libres) throw new ConflictException("Plus assez de places");
    const id = randomBytes(8).toString("hex");
    const total = d.prix * r.personnes;
    db.prepare("INSERT INTO reservations VALUES (?,?,?,?,?,?,?,NULL,'en_attente',?)")
      .run(id, r.departId, r.nom, r.telephone, r.personnes, total, Math.ceil(total * 0.3), Math.floor(Date.now() / 1000) + 900);
    return { id };
  }

  @Get("reservations/:id")
  voir(@Param("id") id: string) { return trouver(id); }

  @Post("reservations/:id/paiement")
  payer(@Param("id") id: string, @Body() p: Paiement) {
    if (process.env.PAIEMENT_SIMULE !== "1") throw new ServiceUnavailableException("Paiement non configuré");
    if (trouver(id).statut !== "en_attente") throw new ConflictException("Réservation expirée ou déjà payée");
    db.prepare("UPDATE reservations SET statut = 'payee', operateur = ? WHERE id = ?").run(p.operateur, id);
    return trouver(id);
  }

  @Get("admin/reservations")
  toutes(@Headers("x-admin-token") t?: string) {
    verifierAdmin(t);
    return db.prepare("SELECT r.*, d.destination, d.date FROM reservations r JOIN departs d ON d.id = r.departId ORDER BY r.expireLe DESC").all();
  }

  @Patch("admin/reservations/:id")
  modifierReservation(@Param("id") id: string, @Body() r: any, @Headers("x-admin-token") t?: string) {
    verifierAdmin(t);
    const keys = Object.keys(r).filter(k => ["nom", "telephone", "statut"].includes(k));
    if (keys.length === 0) return { id };
    const setClause = keys.map(k => `${k} = ?`).join(", ");
    db.prepare(`UPDATE reservations SET ${setClause} WHERE id = ?`).run(...keys.map(k => r[k]), id);
    return { id, ...r };
  }

  @Get("admin/departs")
  stock(@Headers("x-admin-token") t?: string) { verifierAdmin(t); return db.prepare(DEPARTS).all(); }

  @Post("admin/departs")
  ajouter(@Body() d: Depart, @Headers("x-admin-token") t?: string) {
    verifierAdmin(t);
    const { lastInsertRowid } = db.prepare("INSERT INTO departs (destination, date, places, prix) VALUES (?,?,?,?)").run(d.destination, d.date, d.places, d.prix);
    return { id: Number(lastInsertRowid), ...d };
  }
}
