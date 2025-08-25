import type { Preview } from '@storybook/react'
import '../src/styles/theme.css'

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    backgrounds: {
      default: 'app',
      values: [
        { name: 'app', value: 'var(--bg)' },
        { name: 'light', value: '#ffffff' },
        { name: 'dark', value: '#0b0c10' }
      ]
    }
  },
  decorators: [
    (Story) => {
      // Try to auto-detect based on background color
      const isLight = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() === '#f8fafc'
      document.documentElement.setAttribute('data-theme', isLight ? 'light' : 'dark')
      return Story()
    }
  ]
}
export default preview
