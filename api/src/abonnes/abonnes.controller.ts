import { Body, Controller, Post } from "@nestjs/common";
import { db } from "../common/database";
import { Abonne } from "../dto";

@Controller("abonnes")
export class AbonnesController {
  @Post()
  creer(@Body() a: Abonne) {
    db.prepare("INSERT OR IGNORE INTO abonnes VALUES (?)").run(a.email);
    return { ok: true };
  }
}
