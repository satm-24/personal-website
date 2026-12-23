// The game on MIT's Green Building, which has 9 x 17 windows.
export const COLS = 9;
export const ROWS = 17;

type Cells = number[][];

// prettier-ignore
const SHAPES: Cells[] = [
	[[0, 0], [1, 0], [2, 0], [3, 0]],
	[[0, 0], [1, 0], [0, 1], [1, 1]],
	[[1, 0], [0, 1], [1, 1], [2, 1]],
	[[1, 0], [2, 0], [0, 1], [1, 1]],
	[[0, 0], [1, 0], [1, 1], [2, 1]],
	[[2, 0], [0, 1], [1, 1], [2, 1]],
	[[0, 0], [0, 1], [1, 1], [2, 1]]
];

const turn = (cells: Cells): Cells => {
	const tall = Math.max(...cells.map(([, y]) => y));
	return cells.map(([x, y]) => [tall - y, x]);
};

const emptyRow = () => Array<number>(COLS).fill(0);

export class Tetris {
	/** 0 is empty, 1 to 7 is the piece that landed there */
	board = Array.from({ length: ROWS }, emptyRow);
	lines = 0;
	kind = 0;
	cells: Cells = [];
	x = 0;
	y = 0;
	private plan = { turns: 0, x: 0 };

	constructor() {
		this.spawn();
	}

	private fits(cells: Cells, x: number, y: number) {
		return cells.every(([cx, cy]) => this.board[y + cy]?.[x + cx] === 0);
	}

	private spawn() {
		this.kind = 1 + Math.floor(Math.random() * SHAPES.length);
		this.cells = SHAPES[this.kind - 1];
		this.x = 3;
		this.y = 0;
		if (!this.fits(this.cells, this.x, this.y)) {
			this.board = Array.from({ length: ROWS }, emptyRow);
			this.lines = 0;
		}
		this.think();
	}

	move(dx: number) {
		if (this.fits(this.cells, this.x + dx, this.y)) this.x += dx;
	}

	rotate() {
		const turned = turn(this.cells);
		const kick = [0, -1, 1, -2, -3].find((k) => this.fits(turned, this.x + k, this.y));
		if (kick === undefined) return;
		this.cells = turned;
		this.x += kick;
	}

	/** Falls one row, or lands and brings in the next piece. Returns false on landing. */
	step() {
		if (this.fits(this.cells, this.x, this.y + 1)) {
			this.y++;
			return true;
		}
		for (const [cx, cy] of this.cells) this.board[this.y + cy][this.x + cx] = this.kind;
		const kept = this.board.filter((row) => row.includes(0));
		this.lines += ROWS - kept.length;
		this.board = [...Array.from({ length: ROWS - kept.length }, emptyRow), ...kept];
		this.spawn();
		return false;
	}

	/** One step of the computer playing. */
	auto() {
		for (let i = 0; i < 2; i++) {
			if (this.plan.turns > 0) {
				this.rotate();
				this.plan.turns--;
			} else this.move(Math.sign(this.plan.x - this.x));
		}
		this.step();
	}

	/** Tries every landing spot and keeps the one that leaves the tidiest board. */
	think() {
		let best = -Infinity;
		let cells = this.cells;
		for (let turns = 0; turns < 4; turns++, cells = turn(cells))
			for (let x = 0; x < COLS; x++) {
				if (!this.fits(cells, x, this.y)) continue;
				let y = this.y;
				while (this.fits(cells, x, y + 1)) y++;
				const board = this.board.map((row) => [...row]);
				for (const [cx, cy] of cells) board[y + cy][x + cx] = 1;
				const score = rate(board);
				if (score > best) {
					best = score;
					this.plan = { turns, x };
				}
			}
	}
}

/** Weights from Yiyuan Lee's "near perfect" Tetris player. */
function rate(board: number[][]) {
	const kept = board.filter((row) => row.includes(0));
	const cleared = ROWS - kept.length;
	let holes = 0;
	const heights = emptyRow().map((_, x) => {
		const top = kept.findIndex((row) => row[x]);
		if (top < 0) return 0;
		holes += kept.slice(top).filter((row) => !row[x]).length;
		return kept.length - top;
	});
	const total = heights.reduce((a, b) => a + b, 0);
	const bumps = heights.slice(1).reduce((sum, h, i) => sum + Math.abs(h - heights[i]), 0);
	return 0.76 * cleared - 0.51 * total - 0.36 * holes - 0.18 * bumps;
}
