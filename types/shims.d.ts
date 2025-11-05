declare module 'expo';
declare module 'expo-asset';
declare module 'expo-router' {
  export const Link: any;
  export type Href = any;
  export const Href: any;
  export const Stack: any;
  export const Tabs: any;
}
declare module 'expo-status-bar' {
  const StatusBar: any;
  export { StatusBar };
}
declare module 'expo-image' {
  export const Image: any;
}
declare module 'expo-web-browser' {
  export function openBrowserAsync(url: string, options?: any): Promise<any>;
  export enum WebBrowserPresentationStyle {
    AUTOMATIC = 'automatic'
  }
}
declare module 'expo-symbols' {
  import { ComponentType } from 'react';
  export const SymbolView: ComponentType<any>;
  export type SymbolViewProps = { name: string };
  export type SymbolWeight = 'regular' | 'medium' | 'bold';
}
declare module '@expo/vector-icons/MaterialIcons' {
  import { ComponentType } from 'react';
  const Icon: ComponentType<any>;
  export default Icon;
}
declare module 'react-native-reanimated' {
  const Reanimated: any;
  export default Reanimated;
  export function useAnimatedRef<T = any>(): any;
  export function useAnimatedStyle(...args: any[]): any;
  export function useScrollOffset(ref?: any): any;
  export function interpolate(...args: any[]): any;
  export type Animated = any;
}
declare module '@react-navigation/bottom-tabs' {
  export type BottomTabBarButtonProps = any;
}
declare module '@react-navigation/elements' {
  export const PlatformPressable: any;
}
declare module 'expo-haptics' {
  export const impactAsync: any;
  export const ImpactFeedbackStyle: any;
}

declare module '@react-navigation/native' {
  export const DarkTheme: any;
  export const DefaultTheme: any;
  export const ThemeProvider: any;
}

// Fallback for other native modules used in the project
declare module 'expo';
declare module 'expo-asset';
