import { Module } from "@nestjs/common";
import { AdminController } from "./admin/admin.controller";
import { DemandesController } from "./demandes/demandes.controller";
import { AbonnesController } from "./abonnes/abonnes.controller";
import { ReservationsController } from "./reservations/reservations.controller";
import { PublicDestinationsController, AdminDestinationsController } from "./destinations/destinations.controller";

@Module({
  controllers: [
    AdminController,
    DemandesController,
    AbonnesController,
    ReservationsController,
    PublicDestinationsController,
    AdminDestinationsController
  ]
})
export class AppModule {}
