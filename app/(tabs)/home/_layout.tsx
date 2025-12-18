// app/(tabs)/home/_layout.tsx
import { Stack } from 'expo-router';

export default function HomeLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: '二十四节气',
        }}
      />
      <Stack.Screen
        name="search"
        options={{
          title: '搜索',
        }}
      />
      <Stack.Screen
        name="detail"
        options={{
          title: '详情',
        }}
      />
    </Stack>
  );
}
