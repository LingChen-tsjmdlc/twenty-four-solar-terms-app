// app/introduce/index.tsx
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Dimensions, Image, PanResponder, View } from 'react-native';
import { Button, IconButton, Text } from 'react-native-paper';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// 介绍数据
const introduceData = [
  {
    id: 1,
    title: '发现二十四节气',
    description:
      '探索中国传统的二十四节气文化，了解每个节气背后的深厚内涵和历史意义',
    image: 'https://r2.zaoliang.fans/temp/open-page-1.webp',
  },
  {
    id: 2,
    title: '学习传统文化',
    description: '深入了解与二十四节气相关的传统习俗、农事活动和文化传承',
    image: 'https://r2.zaoliang.fans/temp/open-page-2.webp',
  },
  {
    id: 3,
    title: '节气生活指南',
    description: '根据不同节气特点，获取相应的生活建议、养生方法和时令活动指南',
    image: 'https://r2.zaoliang.fans/temp/open-page-3.webp',
  },
  {
    id: 4,
    title: '节气文化交流',
    description: '与其他节气爱好者交流心得，分享节气相关的故事、美食和传统体验',
    image: 'https://r2.zaoliang.fans/temp/open-page-4.webp',
  },
];

export default function Introduce() {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  // 动画值 - 保持你原来的
  const translateY = useSharedValue(-screenHeight);
  const translateXTitle = useSharedValue(-screenWidth);

  // ✅ 新增：按钮动画值
  const rightButtonScale = useSharedValue(0); // 右按钮缩放动画
  const rightButtonOpacity = useSharedValue(0); // 右按钮透明度动画

  const currentData = introduceData[currentIndex];

  // 滑动相关 - 保持你原来的
  const position = useRef({ x: 0, y: 0 }).current;
  const gestureHandler = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dx) > Math.abs(gestureState.dy);
      },
      onPanResponderMove: (_, gestureState) => {
        position.x = gestureState.dx;
      },
      onPanResponderRelease: (_, gestureState) => {
        const threshold = screenWidth / 3;

        if (gestureState.dx > threshold && currentIndex > 0) {
          runOnJS(setCurrentIndex)(currentIndex - 1);
        } else if (
          gestureState.dx < -threshold &&
          currentIndex < introduceData.length - 1
        ) {
          runOnJS(setCurrentIndex)(currentIndex + 1);
        }

        position.x = 0;
      },
    }),
  ).current;

  // 图片动画 - 保持你原来的
  const imageAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  // 文字动画 - 保持你原来的
  const titleAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateXTitle.value }],
  }));

  // ✅ 新增：右按钮动画样式
  const rightButtonAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: rightButtonOpacity.value,
      transform: [{ scale: rightButtonScale.value }],
    };
  });

  // 页面加载或切换时执行动画 - 保持你原来的
  useEffect(() => {
    translateY.value = withSpring(0, { damping: 20, stiffness: 100 });
    translateXTitle.value = withSpring(0, { damping: 20, stiffness: 100 });

    // ✅ 新增：根据当前页控制右按钮动画
    if (currentIndex === introduceData.length - 1) {
      // 最后一页：显示"立即体验"按钮（带动画）
      rightButtonOpacity.value = withTiming(1, { duration: 300 });
      rightButtonScale.value = withSpring(1, { damping: 15, stiffness: 150 });
    } else {
      // 非最后一页：隐藏"立即体验"按钮（带动画）
      rightButtonOpacity.value = withTiming(0, { duration: 200 });
      rightButtonScale.value = withTiming(0.8, { duration: 200 });
    }
  }, [currentIndex]);

  // 渲染点指示器 - 保持你原来的
  const renderDots = () => {
    return introduceData.map((_, index) => (
      <View
        key={index}
        className={`h-2 w-2 rounded-full ${
          index === currentIndex
            ? 'bg-green-500 dark:bg-green-400'
            : 'bg-gray-300 dark:bg-gray-600'
        }`}
      />
    ));
  };

  // 下一步逻辑
  const nextSlide = () => {
    if (currentIndex < introduceData.length - 1) {
      translateY.value = withTiming(-screenHeight, { duration: 300 });
      translateXTitle.value = withTiming(
        -screenWidth,
        { duration: 300 },
        () => {
          runOnJS(setCurrentIndex)(currentIndex + 1);
          translateY.value = withSpring(0, { damping: 20, stiffness: 100 });
          translateXTitle.value = withSpring(0, {
            damping: 20,
            stiffness: 100,
          });
        },
      );
    } else {
      // 最后一页：跳转到首页
      console.log('🎉 跳转到首页！');
      router.replace('/(tabs)/home');
    }
  };

  // 上一步逻辑
  const prevSlide = () => {
    if (currentIndex > 0) {
      translateY.value = withTiming(-screenHeight, { duration: 300 });
      translateXTitle.value = withTiming(
        -screenWidth,
        { duration: 300 },
        () => {
          runOnJS(setCurrentIndex)(currentIndex - 1);
          translateY.value = withSpring(0, { damping: 20, stiffness: 100 });
          translateXTitle.value = withSpring(0, {
            damping: 20,
            stiffness: 100,
          });
        },
      );
    }
  };

  return (
    <View
      className="flex-1 bg-green-50 dark:bg-neutral-900"
      {...gestureHandler.panHandlers}
    >
      {/* 图片区域 - 保持你原来的 */}
      <Animated.View
        className="absolute inset-x-8 top-8 h-1/2 overflow-hidden"
        style={imageAnimatedStyle}
      >
        <Image
          source={{ uri: currentData?.image }}
          className="h-full w-full"
          resizeMode="contain"
        />
      </Animated.View>

      {/* 内容区域 */}
      <View className="flex-1 justify-end space-y-8 px-6 pb-10">
        {/* 文字内容 - 改进：更小的灰色文字 + 暗色模式 */}
        <Animated.View
          className="translate-x-0 transition-transform duration-300 ease-in-out"
          style={titleAnimatedStyle}
        >
          <Text className="mb-4 text-4xl font-bold text-green-900 dark:text-green-300">
            {currentData?.title}
          </Text>
          {/* ✅ 改进：更小的灰色文字 + 暗色模式 */}
          <Text className="text-base leading-relaxed text-gray-500 dark:text-gray-400">
            {currentData?.description}
          </Text>
        </Animated.View>

        {/* 进度指示器 - 改进：暗色模式 */}
        <View className="mb-8 flex-row justify-center space-x-2">
          {renderDots()}
        </View>

        {/* ✅ 底部导航：左箭头 + 右按钮（动态：箭头 或 "立即体验"） */}
        <View className="flex-row items-center justify-between">
          {/* 👈 左箭头：上一步 - 改进：第一页时完全隐藏 */}
          {currentIndex > 0 && (
            <Animated.View style={{ opacity: currentIndex > 0 ? 1 : 0 }}>
              <IconButton
                icon="arrow-left"
                size={32}
                onPress={prevSlide}
                style={{
                  backgroundColor: 'transparent',
                  borderWidth: 1,
                  borderColor: '#ccc dark:#555',
                  borderRadius: 20,
                  marginHorizontal: 8,
                }}
              />
            </Animated.View>
          )}

          {/* 占位空间：当第一页时让右按钮居中 */}
          {currentIndex === 0 && <View style={{ width: 56 }} />}

          {/* 👉 右侧：动态按钮（箭头 或 "立即体验"） */}
          {currentIndex < introduceData.length - 1 ? (
            // 不是最后一页：显示右箭头
            <IconButton
              icon="arrow-right"
              size={32}
              onPress={nextSlide}
              style={{
                backgroundColor: 'transparent',
                borderWidth: 1,
                borderColor: '#ccc dark:#555',
                borderRadius: 20,
                marginHorizontal: 8,
              }}
            />
          ) : (
            // 最后一页：显示"立即体验"按钮（带动画）
            <Animated.View style={rightButtonAnimatedStyle}>
              <Button
                mode="contained"
                onPress={nextSlide}
                style={{
                  backgroundColor: '#10B981', // 暗色模式适配
                  borderRadius: 25,
                  minWidth: 120,
                }}
                labelStyle={{
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: 16,
                }}
              >
                立即体验
              </Button>
            </Animated.View>
          )}
        </View>
      </View>
    </View>
  );
}
