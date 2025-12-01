import React, { useState } from 'react'

export default function Toggle(props) {
  // Initialize from passed `checked` prop; use boolean fallback
  const [on, setOn] = useState(props.checked ?? false)

  function handleClick() {
    // compute new state then notify parent with the new value using onChange
    const newOn = !on
    setOn(newOn)
    if (typeof props.onChange === 'function') props.onChange(newOn)
  }

  return (
    <div data-testid="toggle">
      <h2>Toggle</h2>
      <div>State: <strong>{on ? 'ON' : 'OFF'}</strong></div>
      <button data-testid="toggle-button" onClick={handleClick}>{on ? 'Turn off' : 'Turn on'}</button>
    </div>
  )
}
