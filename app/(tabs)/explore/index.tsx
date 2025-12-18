// app/(tabs)/explore.tsx
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, useColorScheme, View } from 'react-native';
import {
  Button,
  Card,
  Chip,
  Divider,
  IconButton,
  Searchbar,
  Text,
  useTheme,
} from 'react-native-paper';

import { CustomHeader } from '@/components/CustomHeader';
// 导入JS模块数据
import type { Article as ImportedArticle } from '@/data/recommended-articles';
import recommendedArticles from '@/data/recommended-articles';

// 定义推荐项目的类型
interface RecommendationItem extends ImportedArticle {
  selected: boolean;
}

export default function ExplorePage() {
  const router = useRouter();
  const paperTheme = useTheme();
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([
    '春',
    '夏',
    '秋',
    '冬',
  ]);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<RecommendationItem[]>(
    [],
  );

  // 季节标签配置
  const seasonTags = [
    {
      id: 'spring',
      label: '春',
      icon: 'local-florist' as const,
      color: '#4CAF50',
      darkColor: '#81C784',
    },
    {
      id: 'summer',
      label: '夏',
      icon: 'wb-sunny' as const,
      color: '#FF9800',
      darkColor: '#FFB74D',
    },
    {
      id: 'autumn',
      label: '秋',
      icon: 'filter-vintage' as const,
      color: '#795548',
      darkColor: '#A1887F',
    },
    {
      id: 'winter',
      label: '冬',
      icon: 'ac-unit' as const,
      color: '#2196F3',
      darkColor: '#64B5F6',
    },
  ];

  // 从JS模块加载数据
  useEffect(() => {
    const loadRecommendations = () => {
      try {
        setIsLoading(true);
        console.log('开始加载文章数据...');

        // 直接使用导入的数据
        if (!Array.isArray(recommendedArticles)) {
          console.error('数据格式错误：应该是一个数组');
          throw new Error('数据格式错误');
        }

        console.log(`找到 ${recommendedArticles.length} 条数据`);

        // 为每个项目添加selected属性
        const articlesWithSelection: RecommendationItem[] =
          recommendedArticles.map((article: ImportedArticle) => ({
            ...article,
            selected: false,
          }));

        console.log('数据转换完成');
        setRecommendations(articlesWithSelection);
      } catch (error) {
        console.error('加载推荐文章失败:', error);

        // 备用方案：使用内联的默认数据
        const defaultData: RecommendationItem[] = [
          {
            id: '1',
            title: '春分活动',
            subtitle: '春天的乐趣',
            description: '参与春分的特别活动，享受大自然的魅力。',
            content:
              '# 春分活动指南\n\n## 什么是春分？\n春分是二十四节气中的第四个节气，通常在每年的3月20日或21日。\n\n## 主要活动\n1. **踏青** - 走出户外感受春天的气息\n2. **放风筝** - 利用春分的风力\n3. **植树** - 春分时节最适宜植树\n4. **吃春菜** - 品尝春季时令蔬菜\n\n## 注意事项\n- 春分时节气温变化大，注意增减衣物\n- 春季花粉过敏患者需注意防护',
            author: '小明',
            category: '活动',
            season: '春',
            selected: false,
          },
          {
            id: '2',
            title: '夏至的故事',
            subtitle: '了解夏季的习俗',
            description: '共同探讨夏至的传统与故事，丰富你的文化知识。',
            content:
              '# 夏至的传说与传统\n\n## 夏至简介\n夏至是北半球一年中白昼最长的一天，通常在6月21日或22日。\n\n## 传统习俗\n- **吃面** - "冬至饺子夏至面"\n- **祭神** - 古代有祭地祀的习俗\n- **避暑** - 古代帝王会到避暑山庄避暑\n\n## 科学知识\n夏至时太阳直射北回归线，是北半球接受太阳辐射最多的时候。',
            author: '小红',
            category: '文化',
            season: '夏',
            selected: false,
          },
          {
            id: '3',
            title: '秋分美食',
            subtitle: '尝试季节美食',
            description: '发现秋分特别菜肴，庆祝丰收的季节。',
            content:
              '# 秋分时节美食推荐\n\n## 秋分饮食原则\n秋分时节，昼夜平分，饮食上也要阴阳平衡。\n\n## 推荐菜品\n### 1. 蟹黄豆腐\n**材料**：\n- 嫩豆腐 1块\n- 蟹黄 50g\n- 姜末 适量\n\n**做法**：\n1. 豆腐切块焯水\n2. 热锅凉油，爆香姜末\n3. 加入蟹黄炒香\n4. 放入豆腐，加少量水炖煮\n\n### 2. 桂花糯米藕\n秋季桂花飘香，与莲藕搭配相得益彰。',
            author: '小刚',
            category: '美食',
            season: '秋',
            selected: false,
          },
          {
            id: '4',
            title: '冬至习俗',
            subtitle: '体验冬季传统',
            description: '参与冬至的诸多习俗，感受文化的传承。',
            content:
              '# 冬至传统习俗大全\n\n## 冬至的意义\n冬至是二十四节气中最早被确立的节气之一，有着"冬至大如年"的说法。\n\n## 南北习俗差异\n### 北方\n- **吃饺子** - "冬至不端饺子碗，冻掉耳朵没人管"\n- 羊肉汤、馄饨\n\n### 南方\n- **吃汤圆** - 象征团圆\n- 年糕、赤豆糯米饭\n\n## 现代庆祝方式\n- 家庭聚餐\n- 制作传统食物\n- 祭祖活动',
            author: '小李',
            category: '习俗',
            season: '冬',
            selected: false,
          },
        ];

        setRecommendations(defaultData);
        console.log('使用默认数据');
      } finally {
        setIsLoading(false);
      }
    };

    loadRecommendations();
  }, []);

  // 获取标签颜色
  const getTagColor = (tag: (typeof seasonTags)[0], selected: boolean) => {
    if (!selected) {
      return isDarkMode ? '#374151' : paperTheme.colors.surfaceVariant;
    }
    return isDarkMode ? tag.darkColor : tag.color;
  };

  // 处理标签选择
  const handleTagPress = (tag: string) => {
    if (selectedTags.includes(tag)) {
      if (selectedTags.length > 1) {
        setSelectedTags(selectedTags.filter((t) => t !== tag));
      }
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  // 处理项目选择
  const handleItemSelect = (id: string) => {
    setRecommendations(
      recommendations.map((item) =>
        item.id === id ? { ...item, selected: !item.selected } : item,
      ),
    );
  };

  // 处理分享
  const handleShare = () => {
    const selectedItems = recommendations.filter((item) => item.selected);
    console.log('分享选中的项目:', selectedItems);
  };

  // 处理收藏
  const handleCollect = () => {
    const selectedItems = recommendations.filter((item) => item.selected);
    console.log('收藏选中的项目:', selectedItems);
  };

  // 处理添加按钮点击
  const handleAddPress = () => {
    console.log('添加新内容');
    router.push('/explore/add-article');
  };

  // 处理搜索按钮点击
  const handleSearchPress = () => {
    setIsSearchActive(true);
  };

  // 处理查看详情
  const handleViewDetails = (item: RecommendationItem) => {
    console.log('查看详情:', item.title);
    router.push(`/(tabs)/explore/article-details/${item.id}`);
  };

  // 过滤显示的项目
  const filteredRecommendations = recommendations.filter(
    (item) =>
      selectedTags.includes(item.season) &&
      (searchQuery === '' ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.author.toLowerCase().includes(searchQuery.toLowerCase())),
  );

  // 如果有选中项，计算选中数量
  const selectedCount = recommendations.filter((item) => item.selected).length;

  // 重置所有选择
  const resetAllSelections = () => {
    setRecommendations(
      recommendations.map((item) => ({ ...item, selected: false })),
    );
  };

  return (
    <SafeAreaView
      className="flex-1 bg-neutral-50 dark:bg-neutral-900"
      style={{ backgroundColor: paperTheme.colors.background }}
    >
      <CustomHeader
        title="个性化推荐"
        showSearch
        showBack={false}
        onSearchPress={handleSearchPress}
        rightElement={
          <IconButton
            icon={() => (
              <MaterialIcons
                name="add"
                size={24}
                color={isDarkMode ? '#E5E7EB' : paperTheme.colors.onSurface}
              />
            )}
            onPress={handleAddPress}
            mode="contained-tonal"
            className="m-0"
            style={{
              backgroundColor: isDarkMode
                ? '#374151'
                : paperTheme.colors.surfaceVariant,
            }}
          />
        }
      />

      {isSearchActive ? (
        <View className="px-4 pb-2 pt-3">
          <Searchbar
            placeholder="搜索推荐内容..."
            placeholderTextColor={isDarkMode ? '#9CA3AF' : undefined}
            onChangeText={setSearchQuery}
            value={searchQuery}
            className="w-full bg-gray-100 dark:bg-gray-800"
            icon={() => (
              <MaterialIcons
                name="search"
                size={20}
                color={
                  isDarkMode ? '#9CA3AF' : paperTheme.colors.onSurfaceVariant
                }
              />
            )}
            autoFocus
            onSubmitEditing={() => setIsSearchActive(false)}
            onBlur={() => setIsSearchActive(false)}
            right={(props) => (
              <IconButton
                {...props}
                icon="close"
                onPress={() => {
                  setSearchQuery('');
                  setIsSearchActive(false);
                }}
                iconColor={isDarkMode ? '#9CA3AF' : undefined}
              />
            )}
          />
        </View>
      ) : (
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          <View className="px-4 pb-3 pt-4">
            <Text
              variant="titleMedium"
              className="mb-3 font-semibold text-gray-900 dark:text-gray-100"
            >
              按季节筛选
            </Text>
            <View className="flex-row justify-between">
              {seasonTags.map((tag) => {
                const isSelected = selectedTags.includes(tag.label);
                const tagColor = getTagColor(tag, isSelected);
                return (
                  <Chip
                    key={tag.id}
                    selected={isSelected}
                    onPress={() => handleTagPress(tag.label)}
                    className="mx-1 flex-1 justify-center"
                    style={{ backgroundColor: tagColor }}
                    icon={() => (
                      <MaterialIcons
                        name={tag.icon}
                        size={20}
                        color={
                          isSelected
                            ? 'white'
                            : isDarkMode
                              ? tag.darkColor
                              : tag.color
                        }
                      />
                    )}
                    textStyle={{
                      color: isSelected
                        ? 'white'
                        : isDarkMode
                          ? tag.darkColor
                          : tag.color,
                      fontWeight: '600',
                    }}
                  >
                    {tag.label}
                  </Chip>
                );
              })}
            </View>
          </View>

          <Divider className="bg-gray-300 dark:bg-gray-700" />

          <View className="px-4 pb-5 pt-4">
            <View className="mb-3 flex-row items-center justify-between">
              <Text
                variant="titleLarge"
                className="font-semibold text-gray-900 dark:text-gray-100"
              >
                推荐内容
              </Text>

              {selectedCount > 0 && (
                <Button
                  mode="text"
                  onPress={resetAllSelections}
                  textColor={isDarkMode ? '#9CA3AF' : paperTheme.colors.primary}
                  compact
                >
                  取消全选
                </Button>
              )}
            </View>

            {selectedCount > 0 && (
              <View className="mb-3 rounded-lg bg-blue-50 px-3 py-2 dark:bg-blue-900/20">
                <Text
                  variant="bodyMedium"
                  className="font-medium text-blue-500 dark:text-blue-400"
                >
                  已选择 {selectedCount} 个项目
                </Text>
              </View>
            )}

            {isLoading ? (
              <View className="items-center justify-center py-12">
                <MaterialIcons
                  name="hourglass-empty"
                  size={48}
                  color={
                    isDarkMode ? '#4B5563' : paperTheme.colors.onSurfaceVariant
                  }
                />
                <Text
                  variant="bodyLarge"
                  className="my-4 text-center text-gray-800 dark:text-gray-300"
                >
                  加载中...
                </Text>
              </View>
            ) : (
              <>
                {filteredRecommendations.map((item) => {
                  const tag = seasonTags.find((t) => t.label === item.season);
                  const tagColor = isDarkMode ? tag?.darkColor : tag?.color;
                  return (
                    <Card
                      key={item.id}
                      className="mb-3 border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800"
                      mode={isDarkMode ? 'elevated' : 'contained'}
                    >
                      <Card.Content>
                        <View className="mb-2 flex-row items-start justify-between">
                          <View className="mr-2 flex-1">
                            <Text
                              variant="titleMedium"
                              className="mb-1 font-bold text-gray-900 dark:text-gray-100"
                            >
                              {item.title}
                            </Text>
                            <Text
                              variant="bodyMedium"
                              className="text-gray-600 dark:text-gray-400"
                            >
                              {item.subtitle}
                            </Text>
                          </View>
                          <IconButton
                            icon={
                              item.selected
                                ? 'checkbox-marked'
                                : 'checkbox-blank-outline'
                            }
                            iconColor={
                              item.selected
                                ? paperTheme.colors.primary
                                : isDarkMode
                                  ? '#9CA3AF'
                                  : paperTheme.colors.onSurfaceVariant
                            }
                            size={24}
                            onPress={() => handleItemSelect(item.id)}
                          />
                        </View>

                        <View className="mb-2 flex-row">
                          <Chip
                            mode="outlined"
                            className="mr-2 border-gray-300 dark:border-gray-600"
                            textStyle={{
                              fontSize: 12,
                              color: isDarkMode ? '#E5E7EB' : undefined,
                            }}
                          >
                            {item.category}
                          </Chip>
                          <Chip
                            mode="outlined"
                            className="border"
                            style={{ borderColor: tagColor }}
                            textStyle={{
                              fontSize: 12,
                              fontWeight: '600',
                              color: tagColor,
                            }}
                          >
                            {item.season}
                          </Chip>
                        </View>

                        <Text
                          variant="bodyMedium"
                          className="mb-2 leading-5 text-gray-800 dark:text-gray-300"
                        >
                          {item.description}
                        </Text>

                        <View className="flex-row items-center justify-between">
                          <View className="flex-row items-center">
                            <MaterialIcons
                              name="person-outline"
                              size={16}
                              color={
                                isDarkMode
                                  ? '#9CA3AF'
                                  : paperTheme.colors.onSurfaceVariant
                              }
                            />
                            <Text
                              variant="bodySmall"
                              className="ml-1 text-gray-600 dark:text-gray-400"
                            >
                              作者：{item.author}
                            </Text>
                          </View>
                          <Button
                            mode="text"
                            compact
                            onPress={() => handleViewDetails(item)}
                            textColor={paperTheme.colors.primary}
                          >
                            查看详情
                          </Button>
                        </View>
                      </Card.Content>
                    </Card>
                  );
                })}

                {filteredRecommendations.length === 0 && (
                  <View className="items-center justify-center py-12">
                    <MaterialIcons
                      name="inbox"
                      size={64}
                      color={
                        isDarkMode
                          ? '#4B5563'
                          : paperTheme.colors.onSurfaceVariant
                      }
                    />
                    <Text
                      variant="bodyLarge"
                      className="my-4 text-center text-gray-800 dark:text-gray-300"
                    >
                      没有找到相关内容
                    </Text>
                    <Button
                      mode="outlined"
                      onPress={() => {
                        setSelectedTags(['春', '夏', '秋', '冬']);
                        setSearchQuery('');
                        setIsSearchActive(false);
                      }}
                      className="mt-2 border-gray-300 dark:border-gray-600"
                      textColor={isDarkMode ? '#E5E7EB' : undefined}
                    >
                      重置筛选
                    </Button>
                  </View>
                )}
              </>
            )}
          </View>
        </ScrollView>
      )}

      {recommendations.some((item) => item.selected) && !isSearchActive && (
        <View className="flex-row border-t border-gray-300 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
          <Button
            mode="contained-tonal"
            icon="share-variant"
            onPress={handleShare}
            className="mx-2 flex-1 bg-gray-100 dark:bg-gray-700"
            textColor={isDarkMode ? '#E5E7EB' : undefined}
          >
            分享选中
          </Button>
          <Button
            mode="contained"
            icon="bookmark"
            onPress={handleCollect}
            className="mx-2 flex-1"
            contentStyle={{ flexDirection: 'row', paddingVertical: 8 }}
          >
            收藏选中
          </Button>
        </View>
      )}
    </SafeAreaView>
  );
}
