// SPDX-License-Identifier: MIT

import {
  ENTROPIES, Entropy, SLIP39Entropy, SLIP39_ENTROPY_STRENGTHS
} from '../../src/entropies';
import { isAllEqual } from '../../src/utils';

const data = {
  name: 'SLIP39',
  entropy: 'ffffffffffffffffffffffffffffffff',
  strength: SLIP39_ENTROPY_STRENGTHS.ONE_HUNDRED_TWENTY_EIGHT
}

const SLIP39EntropyClass: typeof Entropy = ENTROPIES.getEntropyClass(data.name);

const slip39EntropyClass = new SLIP39EntropyClass(data.entropy);
const slip39Entropy = new SLIP39Entropy(data.entropy);

console.log(
  isAllEqual(slip39EntropyClass.getStrength(), slip39Entropy.getStrength(), data.strength),
  isAllEqual(slip39EntropyClass.getEntropy(), slip39Entropy.getEntropy(), data.entropy),
  isAllEqual(SLIP39EntropyClass.isValidStrength(data.strength), SLIP39Entropy.isValidStrength(data.strength)),
  isAllEqual(SLIP39EntropyClass.isValid(data.entropy), SLIP39Entropy.isValid(data.entropy)),
  isAllEqual(
    SLIP39EntropyClass.generate(SLIP39_ENTROPY_STRENGTHS.FIVE_HUNDRED_TWELVE).length,
    SLIP39Entropy.generate(SLIP39_ENTROPY_STRENGTHS.FIVE_HUNDRED_TWELVE).length
  ),'\n'
);

console.log('Client:', data.name);
console.log('Entropy:', data.entropy);
console.log('Strength:', data.strength);
