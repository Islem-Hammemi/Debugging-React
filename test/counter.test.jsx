import React from 'react'
import { it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import Counter from '../src/components/Counter'

it('initializes with provided initialCount and increments/decrements correctly', () => {
  render(<Counter initialCount={3} />)
  const value = screen.getByTestId('count-value')
  expect(value.textContent).toBe('3')

  const inc = screen.getByTestId('increment')
  fireEvent.click(inc)
  // expected 4, but current buggy code increments by 2
  expect(value.textContent).toBe('4')

  const dec = screen.getByTestId('decrement')
  fireEvent.click(dec)
  expect(value.textContent).toBe('3')
})
