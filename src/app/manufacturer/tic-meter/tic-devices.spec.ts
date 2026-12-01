import { describe, expect, it } from 'vitest';
import { Chameleon } from '@app/shared/models/chameleon';
import { Gamma } from '@app/shared/models/gamma';
import { Zlinky } from '@app/shared/models/zlinky';
import { chameleonToTicDevice, gammaToTicDevice, zlinkyToTicDevice } from './tic-devices';

describe('chameleonToTicDevice', () => {
  // The stable9 /chameleon-ticmeter answer for an MWA1-TIC
  const chameleon: Chameleon = {
    Nwkid: '1a2b',
    ZDeviceName: 'Linky',
    Identifiant: '021861348497',
    'Point de livraison (PDL, PRM)': '09876543210987',
    TICMode: 'Standard',
    'Type de contrat': 'Unknown',
    'Période tarifaire en cours': 'HEURE CREUSE',
    'Période tarifaire demain': 'Unknown',
    'Puissance Max contrat': 6,
    Parameters: [{ 'Version Firmware': null }, { EAST: 5539455 }, { EASF01: 5539.455 }]
  };

  it('shows every summary field the plugin sends', () => {
    expect(chameleonToTicDevice(chameleon).summary.map(item => [item.label, item.value])).toEqual([
      ['manufacturer.chameleon.numero_contrat', '021861348497'],
      ['manufacturer.tic.prm', '09876543210987'],
      ['manufacturer.chameleon.type_contrat', 'Unknown'],
      ['manufacturer.chameleon.periode_tarifaire', 'HEURE CREUSE'],
      ['manufacturer.tic.tomorrow_period', 'Unknown'],
      ['manufacturer.chameleon.puissance_max_contrat', 6],
      ['manufacturer.tic.tic_mode', 'Standard']
    ]);
  });

  it('keeps the parameters in order', () => {
    const device = chameleonToTicDevice(chameleon);
    expect(device.nwkid).toBe('1a2b');
    expect(device.name).toBe('Linky');
    expect(device.parameters.map(parameter => parameter.key)).toEqual(['Version Firmware', 'EAST', 'EASF01']);
  });
});

describe('gammaToTicDevice', () => {
  it('adds the electrical mode and the uptime', () => {
    const gamma: Gamma = {
      Nwkid: '3c4d',
      ZDeviceName: 'TICMeter',
      Identifiant: '21861348497',
      TICMode: 'Historique',
      'Mode Electrique': 'Monophasé',
      'Type de contrat': 'HC..',
      'Période tarifaire en cours': 'HP..',
      'Puissance Max contrat': 30,
      UpTime: '2 days',
      Parameters: [{ 'Code date': '20240101' }]
    };
    const labels = gammaToTicDevice(gamma).summary.map(item => item.label);
    expect(labels).toContain('manufacturer.tic.electric_mode');
    expect(labels).toContain('manufacturer.gamma.uptime');
    expect(gammaToTicDevice(gamma).parameters).toEqual([{ key: 'Code date', value: '20240101' }]);
  });
});

describe('zlinkyToTicDevice', () => {
  const summary = (zlinky: Zlinky) => zlinkyToTicDevice(zlinky).summary.map(item => [item.label, item.value]);

  it('reads the summary from the standard TIC labels', () => {
    // Shape of the stable9 /zlinky answer, standard mono (rest_ZLinky flattens STGE)
    const zlinky: Zlinky = {
      Nwkid: '5e6f',
      ZDeviceName: 'ZLinky',
      'PROTOCOL Linky': 1,
      Parameters: [
        { DateCode: '20230101' },
        { SWBuildID: '0013' },
        { ADSC: '021861348497' },
        { NGTF: 'TEMPO' },
        { LTARF: 'HC BLEU' },
        { EAST: 5539.455 },
        { PREF: 9 },
        { PRM: '09876543210987' },
        { 'STGE: couleur_jour': 'Bleu' },
        { 'STGE: couleur_demain': 'Blanc' }
      ]
    };
    expect(summary(zlinky)).toEqual([
      ['manufacturer.tic.meter_address', '021861348497'],
      ['manufacturer.tic.prm', '09876543210987'],
      ['manufacturer.tic.contract_type', 'TEMPO'],
      ['manufacturer.tic.current_period', 'HC BLEU'],
      ['manufacturer.tic.tomorrow_period', 'Blanc'],
      ['manufacturer.tic.subscribed_power', 9],
      ['manufacturer.tic.tic_mode', 'manufacturer.zlinky.PROTOCOL_LINKY_1']
    ]);
    expect(zlinkyToTicDevice(zlinky).summary.at(-1)?.translateValue).toBe(true);
    expect(zlinkyToTicDevice(zlinky).parameters).toHaveLength(10);
  });

  it('falls back to the historique labels, with the subscribed current in A', () => {
    const zlinky: Zlinky = {
      Nwkid: '7a8b',
      ZDeviceName: 'ZLinky histo',
      'PROTOCOL Linky': 0,
      Parameters: [{ ADC0: '031762345678' }, { OPTARIF: 'BBR(' }, { ISOUSC: 45 }, { PTEC: 'HPJB' }, { DEMAIN: 'BLAN' }]
    };
    expect(summary(zlinky)).toEqual([
      ['manufacturer.tic.meter_address', '031762345678'],
      ['manufacturer.tic.prm', undefined],
      ['manufacturer.tic.contract_type', 'BBR('],
      ['manufacturer.tic.current_period', 'HPJB'],
      ['manufacturer.tic.tomorrow_period', 'BLAN'],
      ['manufacturer.tic.subscribed_current', 45],
      ['manufacturer.tic.tic_mode', 'manufacturer.zlinky.PROTOCOL_LINKY_0']
    ]);
  });

  it('keeps every tile when the plugin sends nothing yet', () => {
    const zlinky: Zlinky = { Nwkid: '5e6f', ZDeviceName: 'ZLinky', 'PROTOCOL Linky': 1, Parameters: [] };
    expect(summary(zlinky).map(([label]) => label)).toContain('manufacturer.tic.subscribed_power');
    expect(summary(zlinky).filter(([, value]) => value === undefined)).toHaveLength(6);
  });
});
