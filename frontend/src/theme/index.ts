import { PaletteMode } from '@mui/material';
import { createTheme, ThemeOptions } from '@mui/material/styles';

// Color palette
const colors = {
  primary: {
    main: '#3B82F6', // Blue-500
    light: '#60A5FA', // Blue-400
    dark: '#1D4ED8', // Blue-700
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: '#8B5CF6', // Violet-500
    light: '#A78BFA', // Violet-400
    dark: '#7C3AED', // Violet-600
    contrastText: '#FFFFFF',
  },
  success: {
    main: '#10B981', // Emerald-500
    light: '#34D399', // Emerald-400
    dark: '#047857', // Emerald-700
  },
  warning: {
    main: '#F59E0B', // Amber-500
    light: '#FCD34D', // Amber-300
    dark: '#D97706', // Amber-600
  },
  error: {
    main: '#EF4444', // Red-500
    light: '#F87171', // Red-400
    dark: '#DC2626', // Red-600
  },
  info: {
    main: '#06B6D4', // Cyan-500
    light: '#22D3EE', // Cyan-400
    dark: '#0891B2', // Cyan-600
  },
};

// Common theme options
const commonThemeOptions: ThemeOptions = {
  typography: {
    fontFamily: [
      '"Inter"',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontWeight: 700,
      fontSize: '2.25rem',
      lineHeight: 1.2,
    },
    h2: {
      fontWeight: 600,
      fontSize: '1.875rem',
      lineHeight: 1.3,
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.4,
    },
    h4: {
      fontWeight: 500,
      fontSize: '1.25rem',
      lineHeight: 1.4,
    },
    h5: {
      fontWeight: 500,
      fontSize: '1.125rem',
      lineHeight: 1.4,
    },
    h6: {
      fontWeight: 500,
      fontSize: '1rem',
      lineHeight: 1.4,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
    },
    caption: {
      fontSize: '0.75rem',
      lineHeight: 1.4,
    },
    button: {
      fontWeight: 500,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 8,
  },
  spacing: 8,
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          paddingTop: 8,
          paddingBottom: 8,
          paddingLeft: 16,
          paddingRight: 16,
          fontWeight: 500,
          textTransform: 'none',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
        contained: {
          '&:hover': {
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.12)',
          },
        },
        outlined: {
          borderWidth: '1.5px',
          '&:hover': {
            borderWidth: '1.5px',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)',
          '&:hover': {
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.12), 0 2px 4px rgba(0, 0, 0, 0.08)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          fontWeight: 500,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
        elevation1: {
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRadius: 0,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 16,
        },
      },
    },
  },
};

// Light theme configuration
const lightTheme = createTheme({
  ...commonThemeOptions,
  palette: {
    mode: 'light' as PaletteMode,
    primary: colors.primary,
    secondary: colors.secondary,
    success: colors.success,
    warning: colors.warning,
    error: colors.error,
    info: colors.info,
    background: {
      default: '#FAFAFA', // Gray-50
      paper: '#FFFFFF',
    },
    text: {
      primary: '#111827', // Gray-900
      secondary: '#6B7280', // Gray-500
      disabled: '#9CA3AF', // Gray-400
    },
    divider: '#E5E7EB', // Gray-200
    action: {
      hover: 'rgba(0, 0, 0, 0.04)',
      selected: 'rgba(59, 130, 246, 0.08)',
      disabled: 'rgba(0, 0, 0, 0.26)',
    },
  },
});

// Dark theme configuration
const darkTheme = createTheme({
  ...commonThemeOptions,
  palette: {
    mode: 'dark' as PaletteMode,
    primary: {
      ...colors.primary,
      main: '#60A5FA', // Lighter blue for dark mode
    },
    secondary: {
      ...colors.secondary,
      main: '#A78BFA', // Lighter violet for dark mode
    },
    success: colors.success,
    warning: colors.warning,
    error: colors.error,
    info: colors.info,
    background: {
      default: '#0F172A', // Slate-900
      paper: '#1E293B', // Slate-800
    },
    text: {
      primary: '#F8FAFC', // Slate-50
      secondary: '#94A3B8', // Slate-400
      disabled: '#64748B', // Slate-500
    },
    divider: '#334155', // Slate-700
    action: {
      hover: 'rgba(255, 255, 255, 0.08)',
      selected: 'rgba(96, 165, 250, 0.16)',
      disabled: 'rgba(255, 255, 255, 0.3)',
    },
  },
});

// Export the default (light) theme
export const theme = lightTheme;
export { darkTheme, lightTheme };

// Theme customization hook (for dynamic theming)
export const createCustomTheme = (customOptions: Partial<ThemeOptions>) => {
  return createTheme({
    ...commonThemeOptions,
    ...customOptions,
  });
};

// Energy level colors for tasks
export const energyColors = {
  1: '#EF4444', // Red-500 (Low energy)
  2: '#F97316', // Orange-500
  3: '#EAB308', // Yellow-500 (Medium energy)
  4: '#22C55E', // Green-500
  5: '#8B5CF6', // Violet-500 (High energy)
};

// Priority colors for tasks
export const priorityColors = {
  low: '#6B7280', // Gray-500
  medium: '#F59E0B', // Amber-500
  high: '#EF4444', // Red-500
};

// Category color options
export const categoryColorOptions = [
  '#3B82F6', // Blue
  '#8B5CF6', // Violet
  '#10B981', // Emerald
  '#F59E0B', // Amber
  '#EF4444', // Red
  '#06B6D4', // Cyan
  '#8B5A2B', // Brown
  '#EC4899', // Pink
  '#84CC16', // Lime
  '#6366F1', // Indigo
];
