import { IsEmail, IsIn, IsInt, IsISO8601, IsOptional, IsString, Length, Matches, Max, MaxLength, Min } from "class-validator";

export class Demande {
  @IsString() @Length(2, 80) nom!: string;
  @Matches(/^\+?[0-9 ]{8,20}$/) telephone!: string;
  @Matches(/^[a-z-]{2,40}$/) destination!: string;
  @IsISO8601() date!: string;
  @IsInt() @Min(1) @Max(60) personnes!: number;
  @IsOptional() @IsString() @MaxLength(1000) message?: string;
}

export class Statut {
  @IsIn(["nouvelle", "rappelee", "confirmee", "annulee"]) statut!: string;
}

export class DestinationDetail {
  @IsString() id!: string;
  @IsString() nom!: string;
  @IsString() region!: string;
  @IsString() img!: string;
  @IsString() resume!: string;
  @IsString() aVoir!: string; // JSON string array
  @IsInt() prix!: number;
  @IsInt() jours!: number;
}

export class Abonne {
  @IsEmail() email!: string;
}

export class Reservation {
  @IsInt() departId!: number;
  @IsString() @Length(2, 80) nom!: string;
  @Matches(/^\+?[0-9 ]{8,20}$/) telephone!: string;
  @IsInt() @Min(1) @Max(12) personnes!: number;
}

export class Paiement { @IsIn(["mixx", "flooz"]) operateur!: string; }

export class Depart {
  @Matches(/^[a-z-]{2,40}$/) destination!: string;
  @IsISO8601() date!: string;
  @IsInt() @Min(1) @Max(60) places!: number;
  @IsInt() @Min(0) prix!: number;
}
