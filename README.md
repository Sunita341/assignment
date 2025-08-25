# Uzence Assignment – React + TypeScript + Storybook

This repository contains two reusable UI components (**InputField** and **Button**) built with **React + TypeScript**, documented via **Storybook**, and structured with scalability in mind.

## ✅ What’s Implemented

### Component 1: `InputField`
- **Features**: label, placeholder, helper text, error message
- **States**: disabled, invalid, loading (spinner)
- **Variants**: `filled` | `outlined` | `ghost`
- **Sizes**: `sm` | `md` | `lg`
- **Optional**: clear button, password visibility toggle, light/dark theme (via CSS variables)
- **Props (as per brief, plus minimal additions)**:
  ```ts
  interface InputFieldProps {
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    label?: string;
    placeholder?: string;
    helperText?: string;
    errorMessage?: string;
    disabled?: boolean;
    invalid?: boolean;
    variant?: 'filled' | 'outlined' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    // Added to satisfy "loading" state and optional features
    loading?: boolean;
    clearable?: boolean;
    passwordToggle?: boolean;
    theme?: 'light' | 'dark';
    id?: string;
    name?: string;
    inputProps?: React.InputHTMLAttributes<HTMLInputElement>; // pass native props like type="password"
  }
  ```

### Component 2: `Button`
- **Variants**: `primary` | `secondary` | `ghost`
- **Sizes**: `sm` | `md` | `lg`
- **States**: default, disabled, loading (spinner)
- **Modern patterns**: `forwardRef`, strict TypeScript props, CSS Modules, small `cn` utility

### Project Structure
```
src/
  components/
    InputField/
      InputField.tsx
      InputField.types.ts
      InputField.module.css
      InputField.stories.tsx
      InputField.test.tsx
      index.ts
    Button/
      Button.tsx
      Button.types.ts
      Button.module.css
      Button.stories.tsx
      index.ts
  components/index.ts
  lib/cn.ts
  styles/theme.css
  setupTests.ts
```

### Storybook
- Stories for default/invalid/disabled/loading/variants/sizes for both components.
- Theming via CSS variables; toggle at runtime on the app page.

### Tests
- `vitest` + `@testing-library/react` basic tests for **InputField**.

---

## ▶️ Run Locally

### 1) Install
```bash
npm install
```

### 2) Dev server
```bash
npm run dev
```
Open the printed URL to view the demo page with both components.

### 3) Storybook
```bash
npm run storybook
```
This opens interactive docs for all components.

### 4) Tests
```bash
npm test
```

### 5) Build (optional)
```bash
npm run build
npm run preview
```

---

## Notes for Reviewers
- The `InputField` adheres to the provided API and adds small, clearly documented props (`loading`, `clearable`, `passwordToggle`, `theme`) to cover optional requirements.
- Styles are **CSS Modules** with design tokens via CSS variables for light/dark themes.
- Components use `forwardRef`, are fully controlled-ready, and support native input props via `inputProps` for flexibility.
