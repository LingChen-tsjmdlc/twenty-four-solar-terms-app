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
          title: '探索主页面',
        }}
      />
      <Stack.Screen
        name="article-details/[id]/index"
        options={{
          title: '文章细节',
        }}
      />
    </Stack>
  );
}
