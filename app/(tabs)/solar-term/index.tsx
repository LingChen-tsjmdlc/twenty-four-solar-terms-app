// app/(tabs)/solar-term/index.tsx
import { Ionicons } from '@expo/vector-icons';
import { useRef } from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  useColorScheme,
  View,
} from 'react-native';
import { Button, Card, Text } from 'react-native-paper';

import { CustomHeader } from '@/components/CustomHeader';

const { width: screenWidth } = Dimensions.get('window');

export default function SolarTermPage() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const scrollX = useRef(new Animated.Value(0)).current;

  // 模拟数据 - 当前节气信息
  const currentSolarTerm = {
    name: '立春',
    date: '2023年2月4日',
    time: '12:30',
    climateTip: '春季温暖，适宜播种。',
    image:
      'https://x0.ifengimg.com/res/2020/FEE301F0F2463DC15F960A9EF4B17F7EB528D22C_size104_w1920_h1080.jpeg',
    details: {
      origin: '立春是二十四节气中的第一个节气，标志着春天的开始。',
      climate: '温度回升，降水增多，春风送暖。',
      farming: '适宜播种和春耕作业。',
      custom: '迎春接福，吃春饼等习俗。',
      poetry: '描绘春天的美丽和生机。',
    },
  };

  // 轮播图数据
  const carouselImages = [
    {
      id: 1,
      uri: 'https://pic2.zhimg.com/v2-f586edc477099de05e22c98a702dffe5_r.jpg',
      title: '立春景色',
    },
    {
      id: 2,
      uri: 'https://www.bizhigq.com/pc-img/2023-04/2233.jpg',
      title: '春季播种',
    },
    {
      id: 3,
      uri: 'https://n.sinaimg.cn/sinakd10107/110/w2048h1262/20230323/3668-f462c2b18e18b8b04c6744dcc738645d.jpg',
      title: '春暖花开',
    },
    {
      id: 4,
      uri: 'https://n.sinaimg.cn/sinacn07/213/w2048h1365/20180323/0404-fysnevk9031266.jpg',
      title: '春意盎然',
    },
  ];

  // 详细信息卡片数据
  const detailCards = [
    {
      id: 1,
      title: '节气起源',
      icon: 'leaf' as const,
      color: '#4CAF50',
      content: currentSolarTerm.details.origin,
    },
    {
      id: 2,
      title: '气候特点',
      icon: 'partly-sunny' as const,
      color: '#FF9800',
      content: currentSolarTerm.details.climate,
    },
    {
      id: 3,
      title: '农事活动',
      icon: 'leaf' as const,
      color: '#8BC34A',
      content: currentSolarTerm.details.farming,
    },
    {
      id: 4,
      title: '文化习俗',
      icon: 'people' as const,
      color: '#E91E63',
      content: currentSolarTerm.details.custom,
    },
    {
      id: 5,
      title: '诗词文学',
      icon: 'book' as const,
      color: '#2196F3',
      content: currentSolarTerm.details.poetry,
    },
  ];

  // 轮播图指示器
  const renderPagination = () => {
    return (
      <View className="absolute inset-x-0 bottom-4 flex-row justify-center">
        {carouselImages.map((_, index) => {
          const inputRange = [
            (index - 1) * (screenWidth - 32),
            index * (screenWidth - 32),
            (index + 1) * (screenWidth - 32),
          ];

          const dotWidth = scrollX.interpolate({
            inputRange,
            outputRange: [8, 20, 8],
            extrapolate: 'clamp',
          });

          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.3, 1, 0.3],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View
              key={index}
              style={{
                width: dotWidth,
                height: 8,
                borderRadius: 4,
                backgroundColor: isDark ? '#fff' : '#000',
                opacity,
                marginHorizontal: 4,
              }}
            />
          );
        })}
      </View>
    );
  };

  // 修复轮播图项 - 使用正确的布局
  const renderCarouselItem = ({ item }: { item: any; index: number }) => (
    <View
      style={{
        width: screenWidth - 32, // 减去左右边距
        marginHorizontal: 0, // 移除水平边距
        paddingHorizontal: 0,
      }}
    >
      <View className="h-48 w-full overflow-hidden rounded-2xl">
        <Image
          className="h-full w-full rounded-2xl"
          source={{ uri: item.uri }}
          resizeMode="cover"
        />
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-gray-50 dark:bg-neutral-900">
      {/* 自定义头部 */}
      <CustomHeader title="节气" showSearch />

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {/* 第一板块：当前节气 */}
        <View className="mx-4 mt-4">
          <Card className="overflow-hidden rounded-2xl bg-white dark:bg-neutral-800">
            <Card.Content className="p-0">
              {/* 标题区域 */}
              <View className="border-b border-gray-100 p-4 dark:border-neutral-700">
                <Text className="text-sm font-semibold text-gray-800 dark:text-white">
                  当前节气：
                  <Text className="text-2xl font-bold text-green-700 dark:text-green-300">
                    {' '}
                    立春
                  </Text>
                </Text>
                <Text className="mt-1 text-xs font-thin text-gray-500 dark:text-gray-400">
                  {currentSolarTerm.date}
                </Text>
              </View>

              {/* 内容区域 - 上下布局 */}
              <View className="p-4">
                {/* 上方：大插图 */}
                <View className="mb-4">
                  <View className="overflow-hidden rounded-2xl">
                    <Image
                      source={{ uri: currentSolarTerm.image }}
                      style={{ width: '100%', height: 160 }}
                      resizeMode="cover"
                    />
                  </View>
                </View>

                {/* 下方：单一提示区域 */}
                <View className="rounded-lg bg-green-50 p-3 dark:bg-green-900/20">
                  <Text className="mb-1 text-sm font-medium text-green-800 dark:text-green-200">
                    节气提示
                  </Text>
                  <Text className="text-sm text-green-700 dark:text-green-300">
                    {currentSolarTerm.climateTip}
                  </Text>
                </View>
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* 第二板块：详细信息 */}
        <View className="mx-4 mt-6">
          <Text className="mb-3 text-lg font-semibold text-gray-800 dark:text-white">
            详细信息
          </Text>

          {detailCards.map((card) => (
            <Card
              key={card.id}
              className="mb-3 rounded-2xl bg-white dark:bg-neutral-800"
              style={{
                shadowColor: isDark ? '#000' : '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: isDark ? 0.1 : 0.05,
                shadowRadius: 8,
                elevation: 2,
              }}
            >
              <Card.Content className="p-4">
                <View className="flex-row items-start">
                  {/* 图标 */}
                  <View
                    className="mr-3 h-10 w-10 items-center justify-center rounded-full"
                    style={{ backgroundColor: `${card.color}15` }}
                  >
                    <Ionicons name={card.icon} size={20} color={card.color} />
                  </View>

                  {/* 文本内容 */}
                  <View className="flex-1">
                    <Text className="mb-1 text-base font-semibold text-gray-800 dark:text-white">
                      {card.title}
                    </Text>
                    <Text className="text-sm leading-5 text-gray-600 dark:text-gray-300">
                      {card.content}
                    </Text>
                  </View>
                </View>
              </Card.Content>
            </Card>
          ))}
        </View>

        {/* 第三板块：轮播图 - 修复布局 */}
        <View className="mx-4 mt-6">
          <Text className="mb-3 text-lg font-semibold text-gray-800 dark:text-white">
            节气相关的美丽图片
          </Text>

          <View className="relative">
            <FlatList
              data={carouselImages}
              renderItem={renderCarouselItem}
              keyExtractor={(item) => item.id.toString()}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onScroll={Animated.event(
                [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                { useNativeDriver: false },
              )}
              scrollEventThrottle={16}
              snapToInterval={screenWidth - 32} // 设置对齐间隔
              decelerationRate="fast" // 快速减速
              contentContainerStyle={{
                paddingHorizontal: 0, // 移除内边距
              }}
            />
            {renderPagination()}
          </View>
        </View>

        {/* 底部按钮 */}
        <View className="mx-4 mt-6 flex-row justify-between">
          <Button
            mode="outlined"
            icon="share"
            onPress={() => console.log('分享')}
            style={{
              flex: 1,
              marginRight: 8,
              borderRadius: 12,
              borderColor: isDark ? '#374151' : '#D1D5DB',
            }}
            labelStyle={{
              color: isDark ? '#fff' : '#374151',
            }}
          >
            分享
          </Button>

          <Button
            mode="contained"
            icon="heart"
            onPress={() => console.log('收藏')}
            style={{
              flex: 1,
              marginLeft: 8,
              borderRadius: 12,
              backgroundColor: isDark ? '#EF4444' : '#DC2626',
            }}
            labelStyle={{
              color: '#fff',
            }}
          >
            收藏
          </Button>
        </View>

        {/* 底部间距 */}
        <View className="h-4" />
      </ScrollView>
    </View>
  );
}
