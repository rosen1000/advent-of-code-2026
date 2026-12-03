import { Grid, vec2 } from '~/utils';

export default {
	part1: (input: string): number => {
		const map = new Grid(input);
		let boxesCount = 0;
		map.forEach((v, pos) => {
			if (v != '#') return;
			for (let i = 1; i < Math.min(map.size.x, map.size.y); i++) {
				if (map.getRel(pos, vec2(i, 0)) != '#') continue;
				if (map.getRel(pos, vec2(0, i)) != '#') continue;
				if (map.getRel(pos, vec2(i, i)) != '#') continue;
				boxesCount++;
			}
		});
		return boxesCount;
	},
	part2: (input: string): number => {
		const map = new Grid(input);
		let boxesCount = 0;
		map.forEach((v, pos) => {
			if (v != '#') return;
			for (let dx = pos.x; dx < map.size.x; dx++) {
				// +1 is important so the sectors dont overlap
				// so top right corner doesnt double count a box from top left
				loop: for (let dy = pos.y + 1; dy < map.size.y; dy++) {
					let vec = vec2(dx, dy);
					let diff = vec.sub(pos);
					for (let i = 0; i < 3; i++) {
						if (map.get(vec) == '#') {
							diff = diff.rotateRight();
							vec = vec.add(diff);
						} else {
							continue loop;
						}
					}
					boxesCount++;
				}
			}
		});
		return boxesCount;
	},
};
