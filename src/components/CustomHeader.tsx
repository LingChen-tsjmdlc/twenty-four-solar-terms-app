// src/components/CustomHeader.tsx
import { View } from 'react-native';
import { IconButton, Text } from 'react-native-paper';
import { useTheme } from 'tamagui';

interface CustomHeaderProps {
  title: string;
  showSearch?: boolean;
  onSearchPress?: () => void;
  rightElement?: React.ReactNode;
}

export function CustomHeader({
  title,
  showSearch = true,
  onSearchPress,
  rightElement,
}: CustomHeaderProps) {
  const theme = useTheme();

  const handleSearchPress = () => {
    if (onSearchPress) {
      onSearchPress();
    } else {
      console.log('搜索按钮被点击');
      // 默认搜索逻辑
      // router.push('/search');
    }
  };

  return (
    <View
      className="mt-6 flex-row items-center justify-between px-4 py-1"
      style={{
        backgroundColor: theme.surface?.val,
      }}
    >
      {/* 标题 */}
      <Text className="font-bold">{title}</Text>

      {/* 右侧区域 */}
      <View className="flex-row items-center space-x-2">
        {rightElement}

        {showSearch && (
          <IconButton
            icon="magnify"
            size={24}
            onPress={handleSearchPress}
            iconColor={theme.onSurface?.val}
            mode="contained-tonal"
            style={{
              margin: 0,
              backgroundColor: theme.surfaceVariant?.val,
            }}
          />
        )}
      </View>
    </View>
  );
}
