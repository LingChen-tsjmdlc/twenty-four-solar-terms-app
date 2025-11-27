// app/(tabs)/_layout.tsx
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Animated, Pressable } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { useTheme } from 'tamagui';

// 带动画的 Tab 图标组件
const AnimatedTabIcon = ({
  name,
  color,
  size = 24,
  focused,
}: {
  name: string;
  color: string;
  size?: number;
  focused: boolean;
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (focused) {
      // 选中时的放大动画
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1.2,
          tension: 150,
          friction: 3,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // 取消选中时的缩小动画
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 150,
          friction: 3,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0.7,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [focused]);

  const getIconComponent = () => {
    switch (name) {
      case 'home':
        return <Ionicons name="home" size={size} color={color} />;
      case 'solar-term':
        return <Ionicons name="calendar" size={size} color={color} />;
      case 'interaction':
        return <Ionicons name="chatbubbles" size={size} color={color} />;
      case 'explore':
        return <Ionicons name="compass" size={size} color={color} />;
      case 'profile':
        return <Ionicons name="person" size={size} color={color} />;
      default:
        return <Ionicons name="help-circle" size={size} color={color} />;
    }
  };

  return (
    <Animated.View
      style={{
        transform: [{ scale: scaleAnim }],
        opacity: opacityAnim,
        // 增加图标容器的内边距
        paddingVertical: 4, // 上下间距
      }}
    >
      {getIconComponent()}
    </Animated.View>
  );
};

// 带按压动画的 Tab 按钮包装器
const AnimatedTabButton = ({ children, onPress }: any) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.85,
      tension: 150,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 150,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={{ flex: 1 }}
    >
      <Animated.View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          transform: [{ scale: scaleAnim }],
          // 增加按钮容器的内边距
          paddingVertical: 8,
        }}
      >
        {children}
      </Animated.View>
    </Pressable>
  );
};

export default function TabLayout() {
  const theme = useTheme();

  return (
    <PaperProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: theme.primary?.val,
          tabBarInactiveTintColor: theme.outline?.val,
          tabBarStyle: {
            backgroundColor: theme.background?.val,
            borderTopWidth: 1,
            borderTopColor: theme.outlineVariant?.val,
            // 增加整体高度，提供更多空间
            height: 70, // 从 60 增加到 70
            // 调整内边距，提供更多空间
            paddingBottom: 16, // 从 12 增加到 16
            paddingTop: 10, // 从 6 增加到 10
            // 增加安全区域
            paddingHorizontal: 4,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
            // 增加文字与图标的间距
            marginBottom: 4, // 添加底部间距
          },
          tabBarIconStyle: {
            // 调整图标位置
            marginBottom: 1,
            // 增加图标容器大小
            minHeight: 32,
          },
          // 使用自定义的 Tab 按钮包装器
          tabBarButton: (props) => (
            <AnimatedTabButton onPress={props.onPress}>
              {props.children}
            </AnimatedTabButton>
          ),
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: '二十四节气',
            tabBarIcon: ({ color, size, focused }) => (
              <AnimatedTabIcon
                name="home"
                color={color}
                size={size}
                focused={focused}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="solar-term"
          options={{
            title: '节气',
            tabBarIcon: ({ color, size, focused }) => (
              <AnimatedTabIcon
                name="solar-term"
                color={color}
                size={size}
                focused={focused}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="interaction"
          options={{
            title: '互动',
            tabBarIcon: ({ color, size, focused }) => (
              <AnimatedTabIcon
                name="interaction"
                color={color}
                size={size}
                focused={focused}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="explore"
          options={{
            title: '探索',
            tabBarIcon: ({ color, size, focused }) => (
              <AnimatedTabIcon
                name="explore"
                color={color}
                size={size}
                focused={focused}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: '个人',
            tabBarIcon: ({ color, size, focused }) => (
              <AnimatedTabIcon
                name="profile"
                color={color}
                size={size}
                focused={focused}
              />
            ),
          }}
        />
      </Tabs>
    </PaperProvider>
  );
}
