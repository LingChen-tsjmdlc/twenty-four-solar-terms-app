// app/(tabs)/interaction.tsx
import { SafeAreaView, ScrollView, View } from 'react-native';
import Markdown from 'react-native-markdown-display';
import { useTheme } from 'tamagui';

export default function InteractionPage() {
  const theme = useTheme();
  const copy = `# h1 Heading 8-)\n## h2\n**This is some bold text!**\nThis is normal text`;
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: theme.background?.val,
      }}
    >
      <SafeAreaView>
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          style={{ height: '100%' }}
        >
          <Markdown>{copy}</Markdown>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
