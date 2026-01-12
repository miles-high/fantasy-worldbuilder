import { getRandomElement, getRandomNumber } from './random.js';
import * as tribeData from '../data/tribe.js';
import * as creatureData from '../data/creature.js';
import * as artifactData from '../data/artifact.js';
import * as magicData from '../data/magic.js';
import * as conflictData from '../data/conflict.js';

export function generateTribe() {
  const prefix = getRandomElement(tribeData.tribePrefixes);
  const suffix = getRandomElement(tribeData.tribeSuffixes);
  const trait = getRandomElement(tribeData.tribeTraits);
  const lore = getRandomElement(tribeData.tribeLore);

  return {
    title: `The ${prefix}${suffix}`,
    description: `A tribe ${trait}. ${lore}`,
    type: 'Tribe / Culture'
  };
}

export function generateCreature() {
  const adjective = getRandomElement(creatureData.creatureAdjectives);
  const noun = getRandomElement(creatureData.creatureNouns);
  const trait = getRandomElement(creatureData.creatureTraits);
  const behavior = getRandomElement(creatureData.creatureBehaviors);

  return {
    title: `${adjective} ${noun}`,
    description: `An enormous creature ${trait}. ${behavior}`,
    type: 'Creature'
  };
}

export function generateArtifact() {
  const adjective = getRandomElement(artifactData.artifactAdjectives);
  const noun = getRandomElement(artifactData.artifactNouns);
  const material = getRandomElement(artifactData.artifactMaterials);
  const power = getRandomElement(artifactData.artifactPowers);
  const history = getRandomElement(artifactData.artifactHistories);

  return {
    title: `The ${adjective} ${noun}`,
    description: `An ancient ${material} ${noun.toLowerCase()} that ${power}. ${history}`,
    type: 'Artifact'
  };
}

export function generateMagicAbility() {
  const adjective = getRandomElement(magicData.magicAdjectives);
  const noun = getRandomElement(magicData.magicNouns);
  const effect = getRandomElement(magicData.magicEffects);
  const cost = getRandomElement(magicData.magicCosts);

  return {
    title: `${adjective} ${noun}`,
    description: `The ability to ${effect}. Use ${cost}`,
    type: 'Magic Ability'
  };
}

export function generateConflictHook() {
  const type = getRandomElement(conflictData.conflictTypes);
  const complication = getRandomElement(conflictData.conflictComplications);
  const stake = getRandomElement(conflictData.conflictStakes);
  const twist = getRandomElement(conflictData.conflictTwists);

  return {
    title: `${type}'s Last Stand`,
    description: `${complication}. ${stake}. ${twist}`,
    type: 'Conflict Hook'
  };
}

// Category to generator function mapping
export const categoryGenerators = {
  'Tribe / Culture': generateTribe,
  'Creature': generateCreature,
  'Artifact': generateArtifact,
  'Magic Ability': generateMagicAbility,
  'Conflict Hook': generateConflictHook
};

export function generateByCategory(category) {
  const generator = categoryGenerators[category];
  if (!generator) {
    throw new Error(`Unknown category: ${category}`);
  }
  return generator();
}
