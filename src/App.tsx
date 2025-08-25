import React, { useState } from 'react'
import { InputField } from './components/InputField'
import { Button } from './components/Button'
import './styles/app.css'

export default function App() {
  const [value, setValue] = useState('')
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  function toggleTheme() {
    const t = theme === 'light' ? 'dark' : 'light'
    setTheme(t)
    document.documentElement.setAttribute('data-theme', t)
  }

  return (
    <div className="container">
      <header>
        <h1>Uzence Assignment: InputField & Button</h1>
        <Button
          label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          variant="secondary"
          onClick={toggleTheme}
        />
      </header>

      <section className="demo-grid">
        <div className="card">
          <h2>InputField Demo</h2>
          <InputField
            label="Username"
            placeholder="Type something..."
            helperText="Helper text example"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            variant="outlined"
            size="md"
            clearable
          />
          <InputField
            label="Password"
            placeholder="Enter password"
            errorMessage="At least 6 characters"
            invalid={value.length > 0 && value.length < 6}
            variant="filled"
            size="md"
            passwordToggle
            inputProps={{ type: 'password' }}
          />
          <InputField
            label="Loading state"
            placeholder="Fetching..."
            loading
            variant="ghost"
            size="lg"
          />
          <InputField
            label="Disabled"
            placeholder="Disabled input"
            disabled
            variant="outlined"
            size="sm"
          />
        </div>

        <div className="card">
          <h2>Button Demo</h2>
          <div className="row">
            <Button label="Primary" onClick={() => alert('Clicked')} />
            <Button label="Secondary" variant="secondary" />
            <Button label="Ghost" variant="ghost" />
          </div>
          <div className="row">
            <Button label="Small" size="sm" />
            <Button label="Medium" size="md" />
            <Button label="Large" size="lg" />
          </div>
          <div className="row">
            <Button label="Loading..." loading />
            <Button label="Disabled" disabled />
          </div>
        </div>
      </section>
    </div>
  )
}
