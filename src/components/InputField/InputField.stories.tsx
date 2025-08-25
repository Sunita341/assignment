import type { Meta, StoryObj } from '@storybook/react'
import React, { useState } from 'react'
import { InputField } from './InputField'

const meta: Meta<typeof InputField> = {
  title: 'Components/InputField',
  component: InputField,
  parameters: {
    layout: 'centered'
  }
}
export default meta

type Story = StoryObj<typeof InputField>

export const Default: Story = {
  render: () => {
    const [v, setV] = useState('')
    return (
      <InputField
        label="Username"
        placeholder="Enter username"
        helperText="Helper text"
        value={v}
        onChange={(e) => setV(e.target.value)}
        variant="outlined"
        size="md"
      />
    )
  }
}

export const Invalid: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter email',
    invalid: true,
    errorMessage: 'Invalid email address',
    variant: 'outlined'
  }
}

export const Disabled: Story = {
  args: {
    label: 'Disabled',
    placeholder: 'Disabled input',
    disabled: true,
    variant: 'outlined'
  }
}

export const Loading: Story = {
  args: {
    label: 'Loading',
    placeholder: 'Fetching...',
    loading: true,
    variant: 'ghost'
  }
}

export const Variants: Story = {
  render: () => {
    const [v, setV] = useState('')
    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <InputField label="Outlined" variant="outlined" value={v} onChange={(e) => setV(e.target.value)} />
        <InputField label="Filled" variant="filled" placeholder="Filled variant" />
        <InputField label="Ghost" variant="ghost" placeholder="Ghost variant" />
      </div>
    )
  }
}

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <InputField label="Small" size="sm" />
      <InputField label="Medium" size="md" />
      <InputField label="Large" size="lg" />
    </div>
  )
}

export const ClearAndPassword: Story = {
  render: () => {
    const [v, setV] = useState('secret')
    return (
      <div style={{ display: 'grid', gap: 12 }}>
        <InputField
          label="Clearable"
          placeholder="Type & clear"
          clearable
          value={v}
          onChange={(e) => setV(e.target.value)}
        />
        <InputField
          label="Password with toggle"
          passwordToggle
          inputProps={{ type: 'password' }}
          placeholder="Enter password"
        />
      </div>
    )
  }
}
