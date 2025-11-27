// eslint-disable-next-line import/no-extraneous-dependencies
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from '@react-navigation/native';
import { Stack } from 'expo-router';
import { NativeWindStyleSheet } from 'nativewind';
import { useColorScheme } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { TamaguiProvider } from 'tamagui';

import { tamaguiConfig } from '../tamagui.config';

NativeWindStyleSheet.setOutput({
  default: 'native',
});

export default function Layout() {
  const colorScheme = useColorScheme();
  const theme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,

      // === 主色调（根据当前节气动态切换）===
      primary: '#4CAF50', // 主绿色（立春-谷雨）
      primaryContainer: '#E8F5E8', // 浅绿容器
      onPrimary: '#FFFFFF', // 主色上的文字
      onPrimaryContainer: '#1B5E20', // 容器上的文字

      // 夏季主色（立夏-大暑）
      // primary: '#FF9800',
      // primaryContainer: '#FFF3E0',
      // onPrimary: '#FFFFFF',
      // onPrimaryContainer: '#E65100',

      // 秋季主色（立秋-霜降）
      // primary: '#FF5722',
      // primaryContainer: '#FFEBEE',
      // onPrimary: '#FFFFFF',
      // onPrimaryContainer: '#BF360C',

      // 冬季主色（立冬-大寒）
      // primary: '#2196F3',
      // primaryContainer: '#E3F2FD',
      // onPrimary: '#FFFFFF',
      // onPrimaryContainer: '#0D47A1',

      // === 次要色调 ===
      secondary: '#FFB74D', // 秋分金黄
      secondaryContainer: '#FFF8E1',
      onSecondary: '#FFFFFF',
      onSecondaryContainer: '#E65100',

      // === 第三色调 ===
      tertiary: '#4FC3F7', // 夏至晴蓝
      tertiaryContainer: '#E1F5FE',
      onTertiary: '#000000',
      onTertiaryContainer: '#01579B',

      // === 错误色调 ===
      error: '#F44336',
      errorContainer: '#FFEBEE',
      onError: '#FFFFFF',
      onErrorContainer: '#B71C1C',

      // === 背景色调 ===
      background: '#FAFAFA', // 宣纸白
      onBackground: '#212121', // 墨黑

      // === 表面色调 ===
      surface: '#FFFFFF', // 纯白
      onSurface: '#212121', // 主要文字
      surfaceVariant: '#F5F5F5', // 浅灰表面
      onSurfaceVariant: '#616161', // 次要文字

      // === 轮廓色调 ===
      outline: '#BDBDBD', // 边框灰
      outlineVariant: '#E0E0E0', // 浅边框

      // === 阴影色调 ===
      shadow: '#000000',
      scrim: '#000000',

      // === 反色色调 ===
      inverseSurface: '#424242',
      inverseOnSurface: '#FAFAFA',
      inversePrimary: '#81C784',

      // === 固定色调（保持不变）===
      surfaceDisabled: '#F5F5F5',
      onSurfaceDisabled: '#BDBDBD',
      backdrop: '#000000',
    },

    // === 圆角配置（可选自定义）===
    roundness: 3, // 统一的圆角大小
  };
  return (
    <TamaguiProvider config={tamaguiConfig} defaultTheme={colorScheme!}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <PaperProvider theme={theme}>
          <Stack
            screenOptions={{
              headerShown: false,
            }}
          />
        </PaperProvider>
      </ThemeProvider>
    </TamaguiProvider>
  );
}
