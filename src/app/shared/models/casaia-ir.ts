// GET /casaia-ir-feed: the commands sent to the CASA.ia A/C controllers to find their infrared code, and the answers

export type CasaiaPairingAction = 'start' | 'stop';
export type CasaiaSearchAction = 'start' | 'stop' | 'previous' | 'next' | 'resume' | 'save' | 'cancel';

export interface CasaiaIrEvent {
  Seq: number;
  // Plugin clock, epoch seconds
  Time: number;
  NwkId: string;
  IEEE: string;
  Tool: 'pairing' | 'search';
  // request is what the plugin sends, the others what it receives
  Event:
    | 'request'
    | 'accepted'
    | 'refused'
    | 'result'
    | 'running'
    | 'paused'
    | 'ended'
    | 'exited'
    | 'unknown'
    | 'saved'
    | 'not-saved';
  Action?: CasaiaSearchAction;
  Code?: string;
  Codes?: string[];
  // Command id and data, hex
  Payload?: string;
}

// Empty until the first request
export interface CasaiaPairingState {
  Request?: CasaiaPairingAction;
  Status?: 'accepted' | 'refused' | 'completed';
  Codes?: string[];
  TimeStamp?: number;
}

export interface CasaiaSearchState {
  Action?: CasaiaSearchAction;
  Status?: 'requested' | 'accepted' | 'refused' | 'saved' | 'not saved';
  Search?: 'running' | 'paused' | 'ended' | 'exited' | 'unknown';
  Code?: string;
  TimeStamp?: number;
}

export interface CasaiaIrDevice {
  NwkId: string;
  // Missing when the model does not have it
  Pairing?: CasaiaPairingState;
  Search?: CasaiaSearchState;
  // The search can begin at a given code
  StartCode?: boolean;
  // The most codes a search limited to a list can have, 0 when the model cannot do it
  CodeList?: number;
}

export interface CasaiaIrFeed {
  Seq: number;
  // Plugin clock, epoch seconds
  Now: number;
  Events: CasaiaIrEvent[];
  // By IEEE
  Devices: Record<string, CasaiaIrDevice>;
}
