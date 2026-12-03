import { describe, expect, it } from '@jest/globals';
import { Client } from './client';
import { Oper } from './server-types';

const base = { SPT: '24', AC_MODE: 'COOL' } as Oper;

describe('Client.modeCommand', () => {
  it('uses AC_MODE alone for units without a power flag', () => {
    expect(Client.modeCommand(base, 'STBY')).toEqual({ AC_MODE: 'STBY' });
    expect(Client.modeCommand(base, 'HEAT')).toEqual({ AC_MODE: 'HEAT' });
  });

  it('switches the power flag for units that have one', () => {
    const wall = { ...base, TURN_ON_OFF: 'ON' } as Oper;
    expect(Client.modeCommand(wall, 'STBY')).toEqual({ TURN_ON_OFF: 'OFF' });
    expect(Client.modeCommand({ ...wall, TURN_ON_OFF: 'OFF' }, 'COOL')).toEqual({
      AC_MODE: 'COOL',
      TURN_ON_OFF: 'ON',
    });
  });
});

describe('Client.isPoweredOn', () => {
  it('reads AC_MODE for units without a power flag', () => {
    expect(Client.isPoweredOn(base)).toBe(true);
    expect(Client.isPoweredOn({ ...base, AC_MODE: 'STBY' })).toBe(false);
  });

  it('reads TURN_ON_OFF for units that have it, whatever AC_MODE says', () => {
    expect(Client.isPoweredOn({ ...base, TURN_ON_OFF: 'OFF' })).toBe(false);
    expect(Client.isPoweredOn({ ...base, TURN_ON_OFF: 'ON' })).toBe(true);
  });
});
