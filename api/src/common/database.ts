import { DatabaseSync } from "node:sqlite";
import "dotenv/config";

export const db = new DatabaseSync(process.env.DB_FILE ?? "detours.db");

// Initialisation des tables de base
db.exec(`CREATE TABLE IF NOT EXISTS demandes (id TEXT PRIMARY KEY, recueLe TEXT, nom TEXT, telephone TEXT,
  destination TEXT, date TEXT, personnes INTEGER, message TEXT, statut TEXT DEFAULT 'nouvelle')`);
db.exec("CREATE TABLE IF NOT EXISTS abonnes (email TEXT PRIMARY KEY)");
db.exec(`CREATE TABLE IF NOT EXISTS destinations (id TEXT PRIMARY KEY, nom TEXT, region TEXT, img TEXT, resume TEXT, aVoir TEXT, prix INTEGER, jours INTEGER)`);
db.exec(`CREATE TABLE IF NOT EXISTS departs (id INTEGER PRIMARY KEY, destination TEXT, date TEXT, places INTEGER, prix INTEGER);
CREATE TABLE IF NOT EXISTS reservations (id TEXT PRIMARY KEY, departId INTEGER, nom TEXT, telephone TEXT, personnes INTEGER,
  total INTEGER, acompte INTEGER, operateur TEXT, statut TEXT, expireLe INTEGER)`);
