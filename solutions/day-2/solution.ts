import _ from 'lodash';

export default {
	part1: (input: string): number => {
		const lights = input.split('');
		let current = 0; // r
		let set = 'roygbv'.split('');
		let distance = 0;
		lights.forEach((light) => {
			let pos = set.findIndex((v) => v == light);
			let dist = current - pos;
			if (dist < 0) {
				distance += -dist;
			} else {
				distance += 6 - dist;
			}
			current = pos;
		});
		return distance;
	},
	part2: (input: string): number => {
		const lights = input.split('');
		const counted = _.countBy(lights);
		const distance =
			Object.values(counted)
				.map((v) => v * 6)
				.reduce((sum, v) => sum + v) - _.size(counted);
		return distance;
	},
};
