import { Controller, Get, Headers } from "@nestjs/common";
import { verifierAdmin } from "../common/utils";

@Controller("admin")
export class AdminController {
  @Get("verif")
  verif(@Headers("x-admin-token") t?: string) {
    verifierAdmin(t);
    return { ok: true };
  }
}
