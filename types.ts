
export interface BotConfig {
  brandName: string;
  ownerName: string;
  website: string;
  services: string[];
  tone: string;
}

export enum BotState {
  IDLE = 'IDLE',
  CONNECTING = 'CONNECTING',
  ACTIVE = 'ACTIVE',
  ERROR = 'ERROR'
}
