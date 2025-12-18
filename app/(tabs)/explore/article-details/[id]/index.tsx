// app/(tabs)/explore/article-details/[id]/index.tsx
import { MaterialIcons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import * as FileSystem from 'expo-file-system';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import * as Sharing from 'expo-sharing';
import { useEffect, useState } from 'react';
import {
  Platform,
  SafeAreaView,
  ScrollView,
  useColorScheme,
  View,
} from 'react-native';
import Markdown from 'react-native-markdown-display';
import {
  Button,
  Chip,
  Divider,
  IconButton,
  Snackbar,
  Text,
  useTheme,
} from 'react-native-paper';

import { CustomHeader } from '@/components/CustomHeader';
// 导入文章数据
import recommendedArticles from '@/data/recommended-articles';
// 导入工具函数
import { getArticleState, saveArticleState } from '@/utils/storage';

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

export default function ArticleDetailsPage() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const navigation = useNavigation();
  const paperTheme = useTheme();
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';

  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // 从 AsyncStorage 加载点赞和收藏状态
  useEffect(() => {
    const loadSavedStates = async () => {
      try {
        const liked = await getArticleState(id as string, 'liked');
        const saved = await getArticleState(id as string, 'saved');

        if (liked) setIsLiked(true);
        if (saved) setIsSaved(true);
      } catch (error) {
        console.error('加载状态失败:', error);
      }
    };

    loadSavedStates();
  }, [id]);

  // 根据ID查找文章
  const article = recommendedArticles.find((item) => item.id === id);

  // 处理分享功能
  const handleShare = async () => {
    if (!article) return;

    try {
      setIsProcessing(true);

      // 复制全文到剪贴板
      const shareText = `标题：${article.title}\n\n${article.content}`;
      await Clipboard.setStringAsync(shareText);

      // 创建临时文件用于分享
      const fileName = `分享_${article.title}_${Date.now()}.txt`;
      // @ts-ignore
      const fileUri = `${FileSystem.cacheDirectory}${fileName}`;

      await FileSystem.writeAsStringAsync(fileUri, shareText, {
        // @ts-ignore
        encoding: FileSystem.EncodingType.UTF8,
      });

      // 检查分享是否可用
      if (await Sharing.isAvailableAsync()) {
        // 分享文件
        await Sharing.shareAsync(fileUri, {
          mimeType: "text/plain",
          dialogTitle: "分享文章",
          UTI: "public.plain-text",
        });

        setSnackbarMessage("文章已分享！");
      } else {
        setSnackbarMessage("文章已复制到剪贴板！");
      }
    } catch (error) {
      console.error('分享失败:', error);
      setSnackbarMessage('分享失败，请重试');
    } finally {
      setIsProcessing(false);
      setSnackbarVisible(true);
    }
  };

  // 处理点赞
  const handleLike = async () => {
    try {
      const newLikedState = !isLiked;
      setIsLiked(newLikedState);

      // 保存到 AsyncStorage
      await saveArticleState(id as string, 'liked', newLikedState);

      setSnackbarMessage(newLikedState ? '已点赞！' : '已取消点赞');
      setSnackbarVisible(true);
    } catch (error) {
      console.error('点赞失败:', error);
      setSnackbarMessage('操作失败，请重试');
      setSnackbarVisible(true);
    }
  };

  // 处理保存为Markdown文件
  const handleSaveAsMarkdown = async () => {
    if (!article) return;

    try {
      setIsProcessing(true);

      // 创建Markdown内容
      const markdownContent = `# ${article.title}\n\n${
        article.subtitle ? `## ${article.subtitle}\n\n` : ""
      }${article.description ? `> ${article.description}\n\n` : ""}${
        article.content
      }\n\n---\n\n*作者：${article.author}*\n*分类：${article.category}*\n*季节：${article.season}*\n*保存时间：${new Date().toLocaleString()}*`;

      // 创建文件名
      const fileName = `${article.title.replace(/[^\w\u4e00-\u9fa5]/g, "_")}_${Date.now()}.md`;

      // 获取文档目录
      // @ts-ignore
      const { documentDirectory } = FileSystem;
      if (!documentDirectory) {
        throw new Error("无法获取文档目录");
      }

      const fileUri = `${documentDirectory}${fileName}`;
      console.log("文件的路径：", fileUri);

      // 写入文件
      await FileSystem.writeAsStringAsync(fileUri, markdownContent, {
        // @ts-ignore
        encoding: FileSystem.EncodingType.UTF8,
      });

      // 更新保存状态
      setIsSaved(true);
      await saveArticleState(id as string, "saved", true);

      setSnackbarMessage(`文章已保存到文档目录：${fileName}`);
      setSnackbarVisible(true);

      // 如果是iOS，可以分享文件
      if (Platform.OS === "ios" && (await Sharing.isAvailableAsync())) {
        await Sharing.shareAsync(fileUri, {
          mimeType: "text/markdown",
          dialogTitle: "保存Markdown文件",
          UTI: "net.daringfireball.markdown",
        });
      }
    } catch (error) {
      console.error('保存失败:', error);
      setSnackbarMessage('保存失败，请重试');
      setSnackbarVisible(true);
    } finally {
      setIsProcessing(false);
    }
  };

  // 处理收藏
  const handleCollect = async () => {
    try {
      const newSavedState = !isSaved;
      setIsSaved(newSavedState);

      // 保存到 AsyncStorage
      await saveArticleState(id as string, 'saved', newSavedState);

      setSnackbarMessage(newSavedState ? '已收藏！' : '已取消收藏');
      setSnackbarVisible(true);
    } catch (error) {
      console.error('收藏失败:', error);
      setSnackbarMessage('操作失败，请重试');
      setSnackbarVisible(true);
    }
  };

  // 处理写评论
  const handleComment = () => {
    console.log('评论文章:', article?.id);
    setSnackbarMessage('评论功能开发中...');
    setSnackbarVisible(true);
  };

  // 如果没有找到文章
  if (!article) {
    return (
      <SafeAreaView
        className="flex-1 bg-neutral-50 dark:bg-neutral-900"
        style={{ backgroundColor: paperTheme.colors.background }}
      >
        <CustomHeader
          title="文章详情"
          showSearch={false}
          showBack
          onBackPress={() => navigation.goBack()}
        />
        <View className="flex-1 items-center justify-center p-6">
          <MaterialIcons
            name="error-outline"
            size={64}
            color={isDarkMode ? '#9CA3AF' : paperTheme.colors.error}
          />
          <Text
            variant="headlineSmall"
            className="mb-2 mt-4 text-center text-gray-800 dark:text-gray-300"
          >
            文章不存在
          </Text>
          <Text
            variant="bodyMedium"
            className="mb-6 text-center text-gray-600 dark:text-gray-400"
          >
            找不到ID为 "{id}" 的文章
          </Text>
          <Button
            mode="contained"
            onPress={() => navigation.goBack()}
            icon="arrow-left"
          >
            返回上一页
          </Button>
        </View>
      </SafeAreaView>
    );
  }

  // 获取季节标签颜色
  const tag = seasonTags.find((t) => t.label === article.season);
  const tagColor = isDarkMode ? tag?.darkColor : tag?.color;

  // Markdown样式配置
  const markdownStyle = {
    body: {
      color: isDarkMode ? '#E5E7EB' : '#374151',
      fontSize: 16,
      lineHeight: 28,
    },
    heading1: {
      color: isDarkMode ? '#F9FAFB' : '#111827',
      fontSize: 32,
      fontWeight: 'bold' as const,
      lineHeight: 40,
      marginTop: 24,
      marginBottom: 16,
      marginHorizontal: 0,
      paddingHorizontal: 4,
    },
    heading2: {
      color: isDarkMode ? '#F3F4F6' : '#1F2937',
      fontSize: 28,
      fontWeight: 'bold' as const,
      lineHeight: 36,
      marginTop: 20,
      marginBottom: 12,
      marginHorizontal: 0,
      paddingHorizontal: 4,
    },
    heading3: {
      color: isDarkMode ? '#E5E7EB' : '#374151',
      fontSize: 24,
      fontWeight: 'bold' as const,
      lineHeight: 32,
      marginTop: 18,
      marginBottom: 10,
      marginHorizontal: 0,
      paddingHorizontal: 4,
    },
    heading4: {
      color: isDarkMode ? '#D1D5DB' : '#4B5563',
      fontSize: 20,
      fontWeight: 'bold' as const,
      lineHeight: 28,
      marginTop: 16,
      marginBottom: 8,
      marginHorizontal: 0,
      paddingHorizontal: 4,
    },
    heading5: {
      color: isDarkMode ? '#9CA3AF' : '#6B7280',
      fontSize: 18,
      fontWeight: 'bold' as const,
      lineHeight: 26,
      marginTop: 14,
      marginBottom: 6,
      marginHorizontal: 0,
      paddingHorizontal: 4,
    },
    heading6: {
      color: isDarkMode ? '#6B7280' : '#9CA3AF',
      fontSize: 16,
      fontWeight: 'bold' as const,
      lineHeight: 24,
      marginTop: 12,
      marginBottom: 4,
      marginHorizontal: 0,
      paddingHorizontal: 4,
    },
    strong: {
      fontWeight: 'bold' as const,
    },
    em: {
      fontStyle: 'italic' as const,
    },
    link: {
      color: paperTheme.colors.primary,
      textDecorationLine: 'underline' as const,
    },
    list_item: {
      marginBottom: 8,
      flexDirection: 'row' as const,
    },
    bullet_list_icon: {
      marginRight: 8,
    },
    bullet_list: {
      marginLeft: 8,
      marginBottom: 12,
    },
    ordered_list: {
      marginLeft: 8,
      marginBottom: 12,
    },
    ordered_list_icon: {
      marginRight: 8,
    },
    paragraph: {
      marginBottom: 16,
    },
    code_inline: {
      backgroundColor: isDarkMode ? '#1F2937' : '#F3F4F6',
      color: isDarkMode ? '#FBBF24' : '#DC2626',
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 4,
      fontFamily: 'monospace',
      fontSize: 14,
    },
    blockquote: {
      backgroundColor: isDarkMode ? '#374151' : '#F9FAFB',
      borderLeftWidth: 4,
      borderLeftColor: paperTheme.colors.primary,
      paddingLeft: 12,
      paddingVertical: 8,
      marginVertical: 12,
      marginLeft: 0,
    },
    hr: {
      backgroundColor: isDarkMode ? '#4B5563' : '#D1D5DB',
      height: 1,
      marginVertical: 20,
    },
  };

  return (
    <SafeAreaView
      className="flex-1 bg-neutral-50 dark:bg-neutral-900"
      style={{ backgroundColor: paperTheme.colors.background }}
    >
      <CustomHeader
        title="文章详情"
        showSearch={false}
        showBack
        onBackPress={() => navigation.goBack()}
        rightElement={
          <IconButton
            icon="share-variant"
            iconColor={isDarkMode ? '#E5E7EB' : paperTheme.colors.onSurface}
            onPress={handleShare}
            disabled={isProcessing}
          />
        }
      />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="p-5">
          {/* 文章标题和基本信息 */}
          <View className="mb-8">
            <Text
              variant="headlineLarge"
              className="mb-4 font-bold text-gray-900 dark:text-gray-100"
              style={{
                fontSize: 28,
                lineHeight: 36,
              }}
            >
              {article.title}
            </Text>

            {article.subtitle && (
              <Text
                variant="titleLarge"
                className="mb-6 text-gray-600 dark:text-gray-400"
                style={{
                  fontSize: 20,
                  lineHeight: 28,
                }}
              >
                {article.subtitle}
              </Text>
            )}

            <View className="mb-6 flex-row flex-wrap items-center gap-3">
              <Chip
                mode="outlined"
                className="border-gray-300 px-3 py-1 dark:border-gray-600"
                textStyle={{ fontSize: 13 }}
              >
                {article.category}
              </Chip>
              <Chip
                mode="outlined"
                className="border px-3 py-1"
                style={{ borderColor: tagColor }}
                textStyle={{
                  fontSize: 13,
                  fontWeight: '600',
                  color: tagColor,
                }}
              >
                {article.season}
              </Chip>
              <View className="ml-2 flex-row items-center">
                <MaterialIcons
                  name="person-outline"
                  size={18}
                  color={
                    isDarkMode ? '#9CA3AF' : paperTheme.colors.onSurfaceVariant
                  }
                />
                <Text
                  variant="bodyMedium"
                  className="ml-2 text-gray-600 dark:text-gray-400"
                >
                  {article.author}
                </Text>
              </View>
            </View>

            {/* 简短描述 */}
            {article.description && (
              <View className="mb-8 rounded-xl border border-blue-100 bg-blue-50 p-4 dark:border-blue-800/30 dark:bg-blue-900/20">
                <Text
                  variant="bodyLarge"
                  className="italic leading-relaxed text-gray-700 dark:text-gray-300"
                >
                  {article.description}
                </Text>
              </View>
            )}
          </View>

          {/* 分割线 */}
          <Divider className="mb-8 bg-gray-300 dark:bg-gray-700" />

          {/* Markdown内容容器 */}
          <View>
            <Markdown style={markdownStyle}>{article.content}</Markdown>
          </View>

          {/* 文章元信息 */}
          <View className="mt-8 border-t border-gray-200 pt-2 dark:border-gray-700">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <MaterialIcons
                  name="calendar-today"
                  size={18}
                  color={
                    isDarkMode ? '#9CA3AF' : paperTheme.colors.onSurfaceVariant
                  }
                />
                <Text
                  variant="bodyMedium"
                  className="ml-2 text-gray-600 dark:text-gray-400"
                >
                  文章ID: {article.id}
                </Text>
              </View>
              <View className="flex-row items-center">
                <MaterialIcons
                  name="category"
                  size={18}
                  color={
                    isDarkMode ? '#9CA3AF' : paperTheme.colors.onSurfaceVariant
                  }
                />
                <Text
                  variant="bodyMedium"
                  className="ml-2 text-gray-600 dark:text-gray-400"
                >
                  分类: {article.category}
                </Text>
              </View>
            </View>
          </View>

          {/* 操作按钮 */}
          <View className="mt-2 border-t border-gray-200 pt-6 dark:border-gray-700">
            <View className="flex-row justify-between">
              {/* 点赞按钮 - 红色 */}
              <Button
                mode={isLiked ? 'contained' : 'outlined'}
                icon={isLiked ? 'thumb-up' : 'thumb-up-outline'}
                onPress={handleLike}
                className="mr-3 flex-1"
                contentStyle={{ paddingVertical: 10 }}
                buttonColor={isLiked ? '#EF4444' : undefined}
                textColor={isLiked ? 'white' : paperTheme.colors.primary}
                disabled={isProcessing}
                loading={isProcessing && !isLiked}
              >
                {isLiked ? '已点赞' : '点赞'}
              </Button>

              {/* 收藏按钮 */}
              <Button
                mode={isSaved ? 'contained' : 'outlined'}
                icon={isSaved ? 'bookmark' : 'bookmark-outline'}
                onPress={handleCollect}
                className="ml-3 flex-1"
                contentStyle={{ paddingVertical: 10 }}
                buttonColor={isSaved ? '#3B82F6' : undefined}
                textColor={isSaved ? 'white' : paperTheme.colors.primary}
                disabled={isProcessing}
                loading={isProcessing && !isSaved}
              >
                {isSaved ? '已收藏' : '收藏'}
              </Button>
            </View>

            {/* 额外的操作按钮 */}
            <View className="mt-4 flex-row justify-center gap-x-4">
              <Button
                mode="text"
                icon="comment-text-outline"
                onPress={handleComment}
                textColor={
                  isDarkMode ? '#9CA3AF' : paperTheme.colors.onSurfaceVariant
                }
                disabled={isProcessing}
              >
                写评论
              </Button>
              <Button
                mode="text"
                icon="download"
                onPress={handleSaveAsMarkdown}
                textColor={
                  isDarkMode ? '#9CA3AF' : paperTheme.colors.onSurfaceVariant
                }
                disabled={isProcessing}
                loading={isProcessing}
              >
                保存离线
              </Button>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* 提示消息 */}
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        action={{
          label: '关闭',
          onPress: () => {
            setSnackbarVisible(false);
          },
        }}
      >
        {snackbarMessage}
      </Snackbar>
    </SafeAreaView>
  );
}
