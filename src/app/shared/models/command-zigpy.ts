export interface CommandZigpy {
  TargetAddr: string;
  GroupAddressFlag: string;
  AckMode: string;
  ProfileId: string;
  ClusterId: string;
  TargetEp: string;
  SourceEp: string;
  Sqn: string;
  payload?: string;
}
