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
        paddingVertical: 4,
      }}
    >
      {getIconComponent()}
    </Animated.View>
  );
};

// 带按压动画的 Tab 按钮包装器
const AnimatedTabButton = (props: any) => {
  const {
    children,
    onPress,
    onLongPress,
    onPressIn,
    onPressOut,
    style,
    ...otherProps
  } = props;

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.85,
      tension: 150,
      friction: 3,
      useNativeDriver: true,
    }).start();

    if (onPressIn) {
      onPressIn();
    }
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 150,
      friction: 3,
      useNativeDriver: true,
    }).start();

    if (onPressOut) {
      onPressOut();
    }
  };

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[{ flex: 1 }, style]}
      {...otherProps}
    >
      <Animated.View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          transform: [{ scale: scaleAnim }],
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
            height: 70,
            paddingBottom: 16,
            paddingTop: 10,
            paddingHorizontal: 4,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
            marginBottom: 4,
          },
          tabBarIconStyle: {
            marginBottom: 1,
            minHeight: 32,
          },
          tabBarButton: (props) => <AnimatedTabButton {...props} />,
        }}
      >
        {/* 关键修复：使用正确的路由配置 */}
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
