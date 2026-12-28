import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import App from './App';

test('a habit you add shows in the list', async () => {
	const user = userEvent.setup();
	render(<App />);

	await user.type(screen.getByLabelText('New habit'), 'Read 10 pages');
	await user.click(screen.getByRole('button', { name: 'Add habit' }));

	expect(screen.getByRole('checkbox', { name: 'Read 10 pages' })).toBeTruthy();
});
