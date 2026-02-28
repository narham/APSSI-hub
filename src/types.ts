export type UserRole = 'PLAYER' | 'MANAGER' | 'COMMISSIONER' | 'SCOUT' | 'OPERATOR';

export interface PlayerStats {
  pace: number;
  shooting: number;
  passing: number;
  dribbling: number;
  defending: number;
  physical: number;
}

export interface Player {
  id: string;
  name: string;
  birthDate: string;
  registrationNumber: string;
  team: string;
  position: string;
  photoUrl: string;
  verified: boolean;
  stats: PlayerStats;
  overall: number;
}

export interface Team {
  id: string;
  name: string;
  logoUrl: string;
  players: string[]; // IDs
}
