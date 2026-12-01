import _ from 'lodash';

// "So, you know how we've been having such bad weather?"
// Yes, the last few days have been a nightmare weather
// about 5cm of snow in over a night with a normal rain
// before that, making the whole city an ice rink.

export default {
	part1: (input: string): number => {
		let ids = input.trim().split('\n').map(Number);
		let found = _.countBy(ids);
		let values = Object.keys(found).map((key) => ({ key: +key, value: found[key]! }));
		let sorted = _.sortBy(values, (v) => v.value);
		sorted.splice(0, sorted.length - 3);
		let out = _.reduce(sorted, (total, curr) => total * curr.key, 1);
		return out;
	},
	part2: (input: string): number => {
		let ids = input.trim().split('\n').map(Number);
		let found = _.countBy(ids);
		let values = Object.keys(found).map((key) => ({ key: +key, value: found[key]! }));
		let sorted = _.sortBy(values, (v) => v.value);
		sorted.splice(3);
		let out = _.reduce(sorted, (total, curr) => total * curr.key, 1);
		return out;
	},
};
