import { vi, it, expect } from 'vitest'
import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import Toggle from '../src/components/Toggle'

it('renders and toggles and calls change callback', () => {
  const mockChange = vi.fn()
  render(<Toggle checked={false} onChange={mockChange} />)

  const button = screen.getByTestId('toggle-button')
  expect(screen.getByTestId('toggle')).toBeTruthy()

  fireEvent.click(button)
  // expect callback called with new value true
  expect(mockChange).toHaveBeenCalledWith(true)
})
