// app/(tabs)/home.tsx
import { Ionicons } from '@expo/vector-icons';
import {
  Image,
  Pressable,
  ScrollView,
  useColorScheme,
  View,
} from 'react-native';
import { Button, Card, Text } from 'react-native-paper';

import { CustomHeader } from '@/components/CustomHeader';

export default function HomePage() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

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
      icon: 'book-outline',
      color: '#4CAF50',
      subtitle: '传统文化学习',
    },
    {
      id: 2,
      title: '生活指南',
      icon: 'restaurant-outline',
      color: '#2196F3',
      subtitle: '养生饮食建议',
    },
    {
      id: 3,
      title: 'AR体验',
      icon: 'camera-outline',
      color: '#FF9800',
      subtitle: '互动体验节气',
    },
    {
      id: 4,
      title: '社区精选',
      icon: 'people-outline',
      color: '#9C27B0',
      subtitle: '用户分享内容',
    },
  ];

  return (
    <View className="flex-1 bg-gray-50 dark:bg-neutral-900">
      {/* 自定义头部 */}
      <CustomHeader title="二十四节气" showSearch />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* 第一板块：当前节气信息 */}
        <View className="mx-4 mt-4">
          <Card className="overflow-hidden rounded-3xl bg-white dark:bg-neutral-800">
            <View className="flex-row">
              {/* 图片区域 */}
              <View className="w-2/5">
                <Image
                  source={{ uri: currentSolarTerm.image }}
                  className="h-56 w-full"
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
              </View>
            </View>
          </Card>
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
              <Card
                key={item.id}
                className="mb-4 w-[48%] rounded-2xl bg-white dark:bg-neutral-800"
                style={{
                  shadowColor: isDark ? '#000' : '#000',
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: isDark ? 0.3 : 0.1,
                  shadowRadius: 8,
                }}
              >
                <Pressable
                  onPress={() => console.log(`点击了${item.title}`)}
                  style={({ pressed }) => ({
                    opacity: pressed ? 0.8 : 1,
                    transform: [{ scale: pressed ? 0.98 : 1 }],
                  })}
                >
                  <View className="items-center p-6">
                    <View
                      className="mb-3 h-16 w-16 items-center justify-center rounded-2xl"
                      style={{
                        backgroundColor: isDark
                          ? `${item.color}20` // 暗色模式透明度更高
                          : `${item.color}15`,
                      }}
                    >
                      <Ionicons
                        name={item.icon as any}
                        size={32}
                        color={item.color}
                      />
                    </View>
                    <Text className="mb-1 text-center text-lg font-semibold text-gray-800 dark:text-white">
                      {item.title}
                    </Text>
                    <Text className="text-center text-sm text-gray-500 dark:text-gray-400">
                      {item.subtitle}
                    </Text>
                  </View>
                </Pressable>
              </Card>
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
            backgroundColor: isDark ? '#22c55e' : '#4CAF50', // 暗色模式使用更亮的绿色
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
    </View>
  );
}
