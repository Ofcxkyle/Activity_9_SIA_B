import { useMemo } from 'react';
import { Colors } from '../constants/theme';
import { useColorScheme } from './use-color-scheme';

/**
 * Return a color from the theme or the provided override.
 * Usage: const background = useThemeColor({ light: '#fff', dark: '#000' }, 'background')
 */
export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: keyof typeof Colors.light | string
) {
  const theme = useColorScheme() ?? 'light';

  const colorFromProps = props[theme as 'light' | 'dark'];

  return useMemo(() => {
    if (colorFromProps) return colorFromProps;
    // Fallback to Colors mapping if available
    const themeColors = (Colors as any)[theme] ?? {};
    return themeColors[colorName] ?? colorFromProps;
  }, [colorFromProps, colorName, theme]);
}