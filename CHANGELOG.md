# @yosnightfly/electra-smart-js-client

## 1.0.9

### Patch Changes

- d258ff2: Support units that switch power with a `TURN_ON_OFF` flag (e.g. wall-mounted): `setMode(id, 'STBY')` now turns them off with the flag instead of `AC_MODE`, other modes turn the flag on, and the new `Client.isPoweredOn()` reads power for both kinds of units.
