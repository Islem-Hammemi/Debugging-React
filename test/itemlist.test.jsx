import React from 'react'
import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ItemList from '../src/components/ItemList'

it('renders items provided', () => {
  const items = [{ id: 1, label: 'A' }, { id: 2, label: 'B' }]
  render(<ItemList items={items} />)

  const list = screen.getByTestId('itemlist')
  expect(list).toBeTruthy()
  expect(screen.getByText('A')).toBeTruthy()
  expect(screen.getByText('B')).toBeTruthy()
})
