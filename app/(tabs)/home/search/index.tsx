// app/(tabs)/home/search/index.tsx
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Button, Searchbar, Text } from 'react-native-paper';

import { CustomHeader } from '@/components/CustomHeader';

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const searchHistory = ['立春', '清明', '冬至', '雨水', '惊蛰'];

  const popularSearches = [
    '二十四节气起源',
    '节气养生',
    '传统习俗',
    '农事活动',
  ];

  return (
    <View className="flex-1 bg-gray-50 dark:bg-neutral-900">
      {/* 自定义头部 - 带返回按钮 */}
      <CustomHeader title="搜索节气" showSearch={false} showBack />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="mx-4 mt-4">
          {/* 搜索框 */}
          <Searchbar
            placeholder="搜索节气、习俗、养生..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={() => console.log('搜索:', searchQuery)}
            className="rounded-2xl"
            autoFocus
          />

          {/* 搜索历史 */}
          {searchHistory.length > 0 && (
            <View className="mt-6">
              <Text className="mb-3 text-lg font-semibold text-gray-800 dark:text-white">
                搜索历史
              </Text>
              <View className="flex-row flex-wrap">
                {searchHistory.map((item, index) => (
                  <Button
                    key={index}
                    mode="outlined"
                    onPress={() => setSearchQuery(item)}
                    style={{ marginRight: 8, marginBottom: 8 }}
                    compact
                  >
                    {item}
                  </Button>
                ))}
              </View>
            </View>
          )}

          {/* 热门搜索 */}
          <View className="mt-6">
            <Text className="mb-3 text-lg font-semibold text-gray-800 dark:text-white">
              热门搜索
            </Text>
            <View className="space-y-3">
              {popularSearches.map((item, index) => (
                <Button
                  key={index}
                  mode="text"
                  onPress={() => setSearchQuery(item)}
                  contentStyle={{ justifyContent: 'flex-start' }}
                  icon="trending-up"
                >
                  {item}
                </Button>
              ))}
            </View>
          </View>

          {/* 最近浏览的节气 */}
          <View className="mt-6">
            <Text className="mb-3 text-lg font-semibold text-gray-800 dark:text-white">
              最近浏览
            </Text>
            <View className="space-y-2">
              {['立春', '清明', '冬至'].map((item, index) => (
                <Button
                  key={index}
                  mode="outlined"
                  onPress={() => console.log('查看节气:', item)}
                  style={{ borderRadius: 12 }}
                  contentStyle={{ justifyContent: 'space-between' }}
                  icon="history"
                >
                  {item}
                </Button>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
