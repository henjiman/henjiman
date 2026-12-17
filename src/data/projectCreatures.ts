import ladybugWalking from '../assets/title-animals/ladybug-walking.webp?inline';
import ladybugFlying from '../assets/title-animals/ladybug-flying.webp?inline';
import treeFrogLeaping from '../assets/title-animals/tree-frog-leaping.webp?inline';
import cardinal from '../assets/title-animals/cardinal.webp?inline';
import prayingMantis from '../assets/title-animals/praying-mantis.webp?inline';
import monarchButterfly from '../assets/title-animals/monarch-butterfly.webp?inline';

interface CharacterPlacement {
	image: string;
	widthEm: number;
	leftEm: number;
	perchEm: number;
	rotationDeg?: number;
	transformOrigin?: string;
}

interface ProjectCreatureConfig {
	characters: CharacterPlacement[];
	titleMarginAtMediumWidthsEm?: number;
}

export const projectCreatures = {
	squarerigger: {
		characters: [
			{ image: ladybugWalking, widthEm: 0.35, leftEm: 3.74, perchEm: 0.39 },
			{ image: ladybugFlying, widthEm: 0.5, leftEm: 5.6, perchEm: -0.18 },
		],
	},
	techxcel: {
		characters: [
			{ image: treeFrogLeaping, widthEm: 1, leftEm: 2.6, perchEm: -0.05 },
		],
	},
	'meteor-scope': {
		characters: [
			{ image: cardinal, widthEm: 1.15, leftEm: 2.05, perchEm: 0.41 },
		],
		titleMarginAtMediumWidthsEm: 0.9,
	},
	mattheessens: {
		characters: [
			{ image: prayingMantis, widthEm: 0.75, leftEm: 5.19, perchEm: 0.4, rotationDeg: 14 },
		],
	},
	'southernmost-point': {
		characters: [
			{ image: monarchButterfly, widthEm: 1, leftEm: 4.22, perchEm: 0.41 },
		],
	},
} satisfies Record<string, ProjectCreatureConfig>;

export type ProjectCreatureKey = keyof typeof projectCreatures;
