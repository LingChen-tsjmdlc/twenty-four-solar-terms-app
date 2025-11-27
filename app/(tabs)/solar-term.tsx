// app/(tabs)/solar-term.tsx
import { Text, View } from 'react-native';
import { useTheme } from 'tamagui';

export default function SolarTermPage() {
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
        当前页面：节气
      </Text>
    </View>
  );
}
