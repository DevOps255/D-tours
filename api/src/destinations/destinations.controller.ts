import { Body, Controller, Delete, Get, Headers, Param, Patch, Post } from "@nestjs/common";
import { db } from "../common/database";
import { verifierAdmin } from "../common/utils";
import { DestinationDetail } from "../dto";

@Controller("destinations")
export class PublicDestinationsController {
  @Get()
  liste() { return db.prepare("SELECT * FROM destinations").all(); }
}

@Controller("admin/destinations")
export class AdminDestinationsController {
  @Get()
  liste(@Headers("x-admin-token") t?: string) { verifierAdmin(t); return db.prepare("SELECT * FROM destinations").all(); }

  @Post()
  creer(@Body() d: DestinationDetail, @Headers("x-admin-token") t?: string) {
    verifierAdmin(t);
    db.prepare("INSERT INTO destinations VALUES (?,?,?,?,?,?,?,?)").run(d.id, d.nom, d.region, d.img, d.resume, d.aVoir, d.prix, d.jours);
    return d;
  }

  @Patch(":id")
  modifier(@Param("id") id: string, @Body() d: Partial<DestinationDetail>, @Headers("x-admin-token") t?: string) {
    verifierAdmin(t);
    const keys = Object.keys(d).filter(k => k !== "id");
    if (keys.length === 0) return { id };
    const setClause = keys.map(k => `${k} = ?`).join(", ");
    db.prepare(`UPDATE destinations SET ${setClause} WHERE id = ?`).run(...keys.map(k => (d as any)[k]), id);
    return { id, ...d };
  }

  @Delete(":id")
  supprimer(@Param("id") id: string, @Headers("x-admin-token") t?: string) {
    verifierAdmin(t);
    db.prepare("DELETE FROM destinations WHERE id = ?").run(id);
    return { id };
  }
}
