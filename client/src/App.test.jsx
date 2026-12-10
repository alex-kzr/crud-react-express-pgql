import React from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import axios from 'axios';
import App from './components/App';

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it('loads and displays users from the API', async () => {
  const request = vi.spyOn(axios, 'get').mockResolvedValue({ data: [{ id: 1, full_name: 'Test user', phone: '123' }] });
  render(<App />);
  expect(await screen.findByText(/Test user/)).toBeTruthy();
  expect(request).toHaveBeenCalledWith('/api/users');
});
