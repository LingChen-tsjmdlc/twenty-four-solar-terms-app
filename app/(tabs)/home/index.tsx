// app/(tabs)/home.tsx
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import {
  Animated,
  Image,
  Pressable,
  ScrollView,
  useColorScheme,
  View,
} from 'react-native';
import { Button, Card, Text } from 'react-native-paper';

import { CustomHeader } from '@/components/CustomHeader';
import { SolarTermModal } from '@/templates/home-page/solar-term-modal';

const PressableCard = ({
  item,
  isDark,
  onPress,
}: {
  item: any;
  isDark: boolean;
  onPress: () => void;
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = useCallback(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 0.97,
        useNativeDriver: true,
        speed: 50,
        bounciness: 0,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0.85,
        duration: 60,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scaleAnim, opacityAnim]);

  const handlePressOut = useCallback(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        speed: 30,
        bounciness: 0,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scaleAnim, opacityAnim]);

  return (
    <Animated.View
      style={{
        transform: [{ scale: scaleAnim }],
        opacity: opacityAnim,
        width: '48%',
        marginBottom: 16,
      }}
    >
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        android_ripple={{
          color: 'rgba(0, 0, 0, 0.03)',
          borderless: false,
        }}
      >
        <Card
          className="rounded-2xl bg-white dark:bg-neutral-800"
          style={{
            shadowColor: isDark ? '#000' : '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: isDark ? 0.3 : 0.1,
            shadowRadius: 8,
          }}
        >
          <View className="items-center p-6">
            <View
              className="mb-3 h-16 w-16 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: isDark ? `${item.color}20` : `${item.color}15`,
              }}
            >
              <Ionicons name={item.icon} size={32} color={item.color} />
            </View>
            <Text className="mb-1 text-center text-lg font-semibold text-gray-800 dark:text-white">
              {item.title}
            </Text>
            <Text className="text-center text-sm text-gray-500 dark:text-gray-400">
              {item.subtitle}
            </Text>
          </View>
        </Card>
      </Pressable>
    </Animated.View>
  );
};

// 然后在 PressableCard 之后定义 HomePage 组件
export default function HomePage() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [modalVisible, setModalVisible] = useState(false);

  // 使用 Animated 值来实现平滑过渡
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  // 平滑的按压动画（进）
  const handlePressIn = useCallback(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 0.98,
        useNativeDriver: true,
        speed: 40,
        bounciness: 0,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0.9,
        duration: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scaleAnim, opacityAnim]);
  // 平滑的按压动画（出）
  const handlePressOut = useCallback(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        speed: 25,
        bounciness: 0,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scaleAnim, opacityAnim]);

  const handlePress = useCallback(() => {
    // 让按压动画完成后再打开模态窗
    setTimeout(() => {
      setModalVisible(true);
    }, 50);
  }, []);

  // 搜索处理函数
  const handleSearchPress = () => {
    // 自定义搜索逻辑（可选）
    console.log('自定义搜索处理');
    router.push('/(tabs)/home/search');
  };

  // 模拟数据
  const currentSolarTerm = {
    name: '立春',
    date: '2月4日',
    weather: '晴转多云',
    temperature: '10℃',
    description:
      '立春，为廿四节气之首。立，是「开始」之意；春，代表着温暖、生长。',
    image:
      'https://x0.ifengimg.com/res/2020/FEE301F0F2463DC15F960A9EF4B17F7EB528D22C_size104_w1920_h1080.jpeg',
    details: {
      period: '2月3日-2月5日',
      meaning: '立春标志着冬季的结束和春季的开始',
      customs: ['迎春', '打春', '咬春'],
      healthTips: [
        '饮食宜清淡，多吃春季蔬菜',
        '适当进行户外运动',
        '注意防寒保暖，预防倒春寒',
      ],
      agriculture: '开始准备春耕，注意防寒防冻',
    },
  };

  const countdownData = {
    currentTerm: '立春',
    nextTerm: '雨水',
    days: 15,
    nextTermDate: '2月19日',
  };

  const recommendations = [
    {
      id: 1,
      title: '节气知识',
      icon: 'book-outline' as const,
      color: '#4CAF50',
      subtitle: '传统文化学习',
    },
    {
      id: 2,
      title: '生活指南',
      icon: 'restaurant-outline' as const,
      color: '#2196F3',
      subtitle: '养生饮食建议',
    },
    {
      id: 3,
      title: 'AR体验',
      icon: 'camera-outline' as const,
      color: '#FF9800',
      subtitle: '互动体验节气',
    },
    {
      id: 4,
      title: '社区精选',
      icon: 'people-outline' as const,
      color: '#9C27B0',
      subtitle: '用户分享内容',
    },
  ];

  return (
    <View className="flex-1 bg-gray-50 dark:bg-neutral-900">
      {/* 自定义头部 */}
      <CustomHeader
        title="二十四节气"
        showSearch
        onSearchPress={handleSearchPress}
      />

      <ScrollView>
        <View className="mx-4 mt-4">
          <Pressable
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={handlePress}
            android_ripple={{
              color: 'rgba(0, 0, 0, 0.03)',
              borderless: false,
            }}
          >
            <Animated.View
              style={{
                transform: [{ scale: scaleAnim }],
                opacity: opacityAnim,
              }}
            >
              <Card className="overflow-hidden rounded-3xl bg-white dark:bg-neutral-800">
                <View className="flex-row">
                  {/* 图片区域 */}
                  <View className="w-2/5">
                    <Image
                      source={{ uri: currentSolarTerm.image }}
                      className="h-64 w-full"
                      resizeMode="cover"
                    />
                  </View>

                  {/* 文字信息区域 */}
                  <View className="flex-1 justify-center p-5">
                    <Text className="mb-1 text-3xl font-bold text-gray-800 dark:text-white">
                      {currentSolarTerm.name}
                    </Text>
                    <Text className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                      {currentSolarTerm.date} · {currentSolarTerm.weather}
                    </Text>
                    <Text className="mb-2 text-2xl font-bold text-green-600 dark:text-green-400">
                      {currentSolarTerm.temperature}
                    </Text>
                    <Text className="text-xs leading-4 text-gray-600 dark:text-gray-300">
                      {currentSolarTerm.description}
                    </Text>

                    {/* 添加点击提示 */}
                    <View className="mt-3 flex-row items-center">
                      <Text className="text-xs text-blue-500 dark:text-blue-400">
                        点击查看详情
                      </Text>
                      <Ionicons
                        name="chevron-forward"
                        size={12}
                        color={isDark ? '#60a5fa' : '#3b82f6'}
                        style={{ marginLeft: 4 }}
                      />
                    </View>
                  </View>
                </View>
              </Card>
            </Animated.View>
          </Pressable>
        </View>

        {/* 第二板块：倒计时 */}
        <View className="mx-4 mt-6">
          <Card className="rounded-3xl bg-white p-6 dark:bg-neutral-800">
            <View className="items-center">
              <Text className="mb-2 text-xl font-bold text-gray-800 dark:text-white">
                倒计时
              </Text>
              <Text className="mb-4 text-sm text-gray-500 dark:text-gray-400">
                距离下一个节气
              </Text>

              <View className="w-full items-center rounded-2xl bg-green-50 px-6 py-4 dark:bg-green-900/20">
                <Text className="mb-1 text-4xl font-bold text-green-600 dark:text-green-400">
                  {countdownData.days}
                </Text>
                <Text className="text-gray-600 dark:text-gray-300">天</Text>
              </View>

              <Text className="mt-4 text-sm text-gray-700 dark:text-gray-300">
                距离
                <Text className="font-semibold text-green-600 dark:text-green-400">
                  {countdownData.nextTerm}
                </Text>
                还有{countdownData.days}天
              </Text>
              <Text className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                {countdownData.nextTerm}：{countdownData.nextTermDate}
              </Text>
            </View>
          </Card>
        </View>

        {/* 第三板块：推荐内容 */}
        <View className="mx-4 mb-4 mt-6">
          <Text className="mb-4 text-2xl font-bold text-gray-800 dark:text-white">
            推荐内容
          </Text>

          <View className="flex-row flex-wrap justify-between">
            {recommendations.map((item) => (
              <PressableCard
                key={item.id}
                item={item}
                isDark={isDark}
                onPress={() => console.log(`点击了${item.title}`)}
              />
            ))}
          </View>
        </View>

        {/* 底部间距 */}
        <View className="h-4" />
      </ScrollView>

      {/* 底部查看日历按钮 */}
      <View className="mx-4 mb-6 mt-2">
        <Button
          mode="contained"
          onPress={() => console.log('查看日历')}
          style={{
            borderRadius: 16,
            backgroundColor: isDark ? '#22c55e' : '#4CAF50',
            height: 52,
          }}
          contentStyle={{ height: 52 }}
          labelStyle={{
            fontSize: 17,
            fontWeight: '600',
            color: '#FFFFFF',
          }}
          icon={({ size, color }) => (
            <Ionicons name="calendar" size={size} color={color} />
          )}
        >
          查看日历
        </Button>
      </View>

      {/* 渲染模态窗组件 */}
      <SolarTermModal
        visible={modalVisible}
        onDismiss={() => setModalVisible(false)}
        solarTerm={currentSolarTerm}
      />
    </View>
  );
}
