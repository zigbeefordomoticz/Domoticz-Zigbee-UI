import { Chameleon } from '@app/shared/models/chameleon';
import { Gamma } from '@app/shared/models/gamma';
import { Zlinky } from '@app/shared/models/zlinky';
import { TicDevice, TicParameter, toTicParameters } from './tic-meter';

// Each REST answer turned into the TicDevice the shared view displays. The summary labels are
// translation keys; a value the plugin does not send shows as a dash.

export function chameleonToTicDevice(chameleon: Chameleon): TicDevice {
  return {
    nwkid: chameleon.Nwkid,
    name: chameleon.ZDeviceName,
    summary: [
      { label: 'manufacturer.chameleon.numero_contrat', value: chameleon.Identifiant },
      { label: 'manufacturer.tic.prm', value: chameleon['Point de livraison (PDL, PRM)'] },
      { label: 'manufacturer.chameleon.type_contrat', value: chameleon['Type de contrat'] },
      { label: 'manufacturer.chameleon.periode_tarifaire', value: chameleon['Période tarifaire en cours'] },
      { label: 'manufacturer.tic.tomorrow_period', value: chameleon['Période tarifaire demain'] },
      { label: 'manufacturer.chameleon.puissance_max_contrat', value: chameleon['Puissance Max contrat'] },
      { label: 'manufacturer.tic.tic_mode', value: chameleon.TICMode }
    ],
    parameters: toTicParameters(chameleon.Parameters)
  };
}

export function gammaToTicDevice(gamma: Gamma): TicDevice {
  return {
    nwkid: gamma.Nwkid,
    name: gamma.ZDeviceName,
    summary: [
      { label: 'manufacturer.gamma.numero_contrat', value: gamma.Identifiant },
      { label: 'manufacturer.gamma.type_contrat', value: gamma['Type de contrat'] },
      { label: 'manufacturer.gamma.periode_tarifaire', value: gamma['Période tarifaire en cours'] },
      { label: 'manufacturer.gamma.puissance_max_contrat', value: gamma['Puissance Max contrat'] },
      { label: 'manufacturer.gamma.tic_mode', value: gamma.TICMode },
      { label: 'manufacturer.tic.electric_mode', value: gamma['Mode Electrique'] },
      { label: 'manufacturer.gamma.uptime', value: gamma.UpTime }
    ],
    parameters: toTicParameters(gamma.Parameters)
  };
}

/** Value of the first TIC label the plugin sent, or undefined (shown as a dash). */
function firstTicValue(parameters: TicParameter[], ...keys: string[]): unknown {
  for (const key of keys) {
    const parameter = parameters.find(item => item.key === key);
    if (parameter) {
      return parameter.value;
    }
  }
  return undefined;
}

/**
 * GET /zlinky sends no summary fields, only the TIC labels of the meter's mode: the summary is read
 * from them, standard label first, then the historique one.
 */
export function zlinkyToTicDevice(zlinky: Zlinky): TicDevice {
  const parameters = toTicParameters(zlinky.Parameters);
  const value = (...keys: string[]) => firstTicValue(parameters, ...keys);
  // PREF is in kVA (standard); a historique meter only has ISOUSC, in A.
  const isousc = value('ISOUSC');
  const subscribed =
    value('PREF') === undefined && isousc !== undefined
      ? { label: 'manufacturer.tic.subscribed_current', value: isousc }
      : { label: 'manufacturer.tic.subscribed_power', value: value('PREF') };
  return {
    nwkid: zlinky.Nwkid,
    name: zlinky.ZDeviceName,
    summary: [
      { label: 'manufacturer.tic.meter_address', value: value('ADSC', 'ADC0') },
      { label: 'manufacturer.tic.prm', value: value('PRM') },
      { label: 'manufacturer.tic.contract_type', value: value('NGTF', 'OPTARIF') },
      { label: 'manufacturer.tic.current_period', value: value('LTARF', 'PTEC') },
      { label: 'manufacturer.tic.tomorrow_period', value: value('STGE: couleur_demain', 'DEMAIN') },
      subscribed,
      {
        label: 'manufacturer.tic.tic_mode',
        value: 'manufacturer.zlinky.PROTOCOL_LINKY_' + zlinky['PROTOCOL Linky'],
        translateValue: true
      }
    ],
    parameters
  };
}
