import test from 'node:test';
import assert from 'node:assert/strict';
import { Tetris, COLS, ROWS } from './tetris.ts';

test('a long self-played game keeps a valid board and clears lines', () => {
	const game = new Tetris();
	let most = 0;
	for (let i = 0; i < 5000; i++) {
		game.auto();
		most = Math.max(most, game.lines);
		assert.equal(game.board.length, ROWS);
		assert.ok(game.board.every((row) => row.length === COLS && row.includes(0)));
		for (const [x, y] of game.cells) assert.equal(game.board[game.y + y][game.x + x], 0);
	}
	assert.ok(most > 20, `only cleared ${most} lines`);
});

test('random key mashing never leaves the board', () => {
	const game = new Tetris();
	const keys = [() => game.move(-1), () => game.move(1), () => game.rotate(), () => game.step()];
	for (let i = 0; i < 20000; i++) {
		keys[Math.floor(Math.random() * 4)]();
		for (const [x, y] of game.cells) assert.equal(game.board[game.y + y]?.[game.x + x], 0);
	}
});
