// app/(tabs)/explore.tsx
import { Text, View } from 'react-native';
import { useTheme } from 'tamagui';

export default function ExplorePage() {
  const theme = useTheme();
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: theme.background?.val,
      }}
    >
      <Text style={{ fontSize: 24, color: theme.onBackground?.val }}>
        当前页面：探索
      </Text>
    </View>
  );
}
