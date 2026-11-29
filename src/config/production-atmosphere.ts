import owner from '../../docs/config/owner-atmosphere-v1.json' with {type:'json'};
import {validateConfig} from './atmosphere.defaults.ts';
// Owner-selected values are immutable product defaults. Lab localStorage never overrides them.
export const PRODUCTION_ATMOSPHERE=validateConfig(owner).config;
export const BRAND={name:'The Arcana',eyebrow:'A sanctuary for symbolic reflection',tagline:{en:'Beyond the Veil of Fate',zh:'命运帷幕之外'}};
