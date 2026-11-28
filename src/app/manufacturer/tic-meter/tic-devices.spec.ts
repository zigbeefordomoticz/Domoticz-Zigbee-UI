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
  it('names the Linky mode with its translation key', () => {
    const zlinky: Zlinky = { Nwkid: '5e6f', ZDeviceName: 'ZLinky', 'PROTOCOL Linky': 1, Parameters: [] };
    expect(zlinkyToTicDevice(zlinky).summary).toEqual([
      { label: 'manufacturer.tic.tic_mode', value: 'manufacturer.zlinky.PROTOCOL_LINKY_1', translateValue: true }
    ]);
  });
});
