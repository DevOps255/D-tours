import { Body, Controller, Get, Headers, Ip, NotFoundException, Param, Patch, Post } from "@nestjs/common";
import { randomUUID } from "crypto";
import { db } from "../common/database";
import { limiter, verifierAdmin } from "../common/utils";
import { Demande, Statut } from "../dto";

@Controller("demandes")
export class DemandesController {
  @Post()
  creer(@Body() d: Demande, @Ip() ip: string) {
    limiter(ip);
    const id = randomUUID();
    db.prepare("INSERT INTO demandes (id, recueLe, nom, telephone, destination, date, personnes, message) VALUES (?,?,?,?,?,?,?,?)")
      .run(id, new Date().toISOString(), d.nom, d.telephone, d.destination, d.date, d.personnes, d.message ?? "");
    return { id };
  }

  @Get()
  liste(@Headers("x-admin-token") token?: string) {
    verifierAdmin(token);
    return db.prepare("SELECT * FROM demandes ORDER BY recueLe DESC").all();
  }

  @Patch(":id")
  changer(@Param("id") id: string, @Body() s: Statut, @Headers("x-admin-token") token?: string) {
    verifierAdmin(token);
    if (!db.prepare("UPDATE demandes SET statut = ? WHERE id = ?").run(s.statut, id).changes) throw new NotFoundException();
    return { id, statut: s.statut };
  }
}
