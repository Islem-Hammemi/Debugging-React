import React from 'react'

export default function ItemList({ items, itemList }) {
  // Accept either `items` or `itemList` (backwards compat) and handle empty lists.
  const list = items ?? itemList ?? []
  if (!list || list.length === 0) return <div data-testid="itemlist-empty">No items provided</div>

  return (
    <div data-testid="itemlist">
      <h2>Items</h2>
      <ul>
        {list.map((it) => (
          <li key={it.id}>{it.label}</li>
        ))}
      </ul>
    </div>
  )
}
