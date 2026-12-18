import "reflect-metadata";
import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { db } from "./common/database";
import { AppModule } from "./app.module";

async function main() {
  // Migration initiale des destinations (seulement si la table est vide)
  if (!db.prepare("SELECT 1 FROM destinations").get()) {
    console.log("Initialisation des données par défaut...");
    const d = [
      ["koutammakou", "Koutammakou", "Kara", "koutammakou.jpg", "Le pays des Batammariba et leurs maisons-tours en terre, inscrit au patrimoine mondial de l’UNESCO.", JSON.stringify(["Les takienta, maisons à étage en terre", "Les paysages de Nadoba", "Une visite avec un guide du village"]), 145000, 3],
      ["kpalime", "Kpalimé", "Plateaux", "kpalime.jpg", "Collines boisées, cascades et ateliers d’artisans.", JSON.stringify(["Le mont Agou", "Les cascades des environs", "Le centre artisanal"]), 65000, 2],
      ["togoville", "Togoville", "Maritime", "togoville.jpg", "Une ville historique au bord du lac Togo, qu’on rejoint en pirogue.", JSON.stringify(["La traversée du lac", "La cathédrale", "Les lieux de mémoire de la ville"]), 30000, 1],
    ];
    for (const row of d) db.prepare("INSERT INTO destinations VALUES (?,?,?,?,?,?,?,?)").run(...row);
  }

  // Départs d’exemple
  if (!db.prepare("SELECT 1 FROM departs").get()) {
    const prix = { koutammakou: 145000, kpalime: 65000, togoville: 30000 };
    for (const [dest, p] of Object.entries(prix))
      for (const jours of [15, 45])
        db.prepare("INSERT INTO departs (destination, date, places, prix) VALUES (?,?,?,?)")
          .run(dest, new Date(Date.now() + jours * 864e5).toISOString().slice(0, 10), 12, p);
  }

  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: process.env.WEB_ORIGIN ?? "http://localhost:3000" });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  await app.listen(process.env.PORT ?? 4000);
}
main();
