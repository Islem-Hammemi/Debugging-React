import React from 'react'
import Counter from './components/Counter'
import Toggle from './components/Toggle'
import ItemList from './components/ItemList'

const sampleItems = [
  { id: 1, label: 'Apple' },
  { id: 2, label: 'Banana' },
  { id: 3, label: 'Cherry' }
]

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>React DevTools Debugging Sample</h1>

      {/* Counter should receive initialCount */}
      <Counter initialCount={5} />

      <hr />

      {/* Toggle also used incorrectly here — we'll debug it */}
      <Toggle onChange={() => console.log('toggled')} checked={true} />

      <hr />

      {/* Pass items as expected by ItemList */}
      <ItemList items={sampleItems} />
    </div>
  )
}
