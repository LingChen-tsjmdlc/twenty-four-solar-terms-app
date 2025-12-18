// src/components/CustomHeader.tsx
import { router } from 'expo-router';
import { View } from 'react-native';
import { IconButton, Text } from 'react-native-paper';
import { useTheme } from 'tamagui';

interface CustomHeaderProps {
  title: string;
  showSearch?: boolean;
  showBack?: boolean; // 新增：是否显示返回箭头
  onSearchPress?: () => void;
  onBackPress?: () => void; // 新增：返回按钮点击事件
  rightElement?: React.ReactNode;
}

export function CustomHeader({
  title,
  showSearch = true,
  showBack = false, // 默认不显示返回箭头
  onSearchPress,
  onBackPress,
  rightElement,
}: CustomHeaderProps) {
  const theme = useTheme();

  const handleSearchPress = () => {
    if (onSearchPress) {
      onSearchPress();
    } else {
      router.push('/(tabs)/home/search');
    }
  };

  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress(); // 如果有自定义回调，使用自定义回调
    } else if (router.canGoBack()) {
      router.back(); // 默认返回上一页
    } else {
      // 如果不能返回，则返回到首页
      router.replace('/(tabs)/home');
    }
  };

  return (
    <View
      className="mt-6 flex-row items-center justify-between px-4 py-1"
      style={{
        backgroundColor: theme.surface?.val,
      }}
    >
      {/* 左侧区域 */}
      <View className="flex-1 flex-row items-center justify-center">
        {/* 返回箭头 */}
        {showBack && (
          <IconButton
            icon="arrow-left"
            size={24}
            onPress={handleBackPress}
            iconColor={theme.onSurface?.val}
            style={{
              margin: 0,
              marginRight: 8,
            }}
          />
        )}

        {/* 标题 */}
        <Text className="flex-1 font-bold" numberOfLines={1}>
          {title}
        </Text>
      </View>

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
