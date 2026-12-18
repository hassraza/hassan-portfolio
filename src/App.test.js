import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';
import { projects } from './data/projects';

const originalFetch = global.fetch;
beforeEach(() => {
  global.fetch = jest.fn(async () => ({ ok: true, headers: new HeadersMock('text/html') }));
});

class HeadersMock {
  constructor(type) {
    this.get = () => type;
  }
}

afterEach(() => { global.fetch = originalFetch; });

async function loadPage() {
  render(<App />);
  await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(2));
}

test('shows the full catalog once, led by PakUniPortal', async () => {
  await loadPage();
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Muhammad Hassan Raza');
  expect(projects[0].title).toBe('PakUniPortal');
  expect(projects).toHaveLength(21);
  expect(new Set(projects.map(p => p.title)).size).toBe(21);
  const repositories = projects.filter(p => p.repo).map(p => p.repo);
  expect(new Set(repositories).size).toBe(11);
  expect(screen.getAllByRole('link', { name: /on GitHub/ })).toHaveLength(11);
  expect(screen.queryByText(/Download/)).toBeNull();
});

test('filters by category and restores the full list', async () => {
  await loadPage();
  fireEvent.click(screen.getByRole('button', { name: 'Cybersecurity' }));
  expect(screen.getByRole('status')).toHaveTextContent('2 of 21');
  expect(screen.queryByText('PakUniPortal')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'All' }));
  expect(screen.getByRole('status')).toHaveTextContent('21 of 21');
});

test('only offers downloads for PDF responses', async () => {
  global.fetch.mockImplementation(async () => ({ ok: true, headers: new HeadersMock('application/pdf') }));
  await loadPage();
  for (const label of ['Resume', 'CV']) {
    const link = await screen.findByRole('link', { name: new RegExp('Download ' + label) });
    expect(link).toHaveAttribute('href', '/documents/' + label.toLowerCase() + '.pdf');
    expect(link).toHaveAttribute('download', `Muhammad_Hassan_Raza_${label}.pdf`);
  }
});
