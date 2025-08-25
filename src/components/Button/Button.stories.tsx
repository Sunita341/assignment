import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './Button'

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: { layout: 'centered' }
}
export default meta

type Story = StoryObj<typeof Button>

export const Primary: Story = { args: { label: 'Primary', variant: 'primary' } }
export const Secondary: Story = { args: { label: 'Secondary', variant: 'secondary' } }
export const Ghost: Story = { args: { label: 'Ghost', variant: 'ghost' } }

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <Button label="Small" size="sm" />
      <Button label="Medium" size="md" />
      <Button label="Large" size="lg" />
    </div>
  )
}

export const LoadingAndDisabled: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <Button label="Loading" loading />
      <Button label="Disabled" disabled />
    </div>
  )
}
