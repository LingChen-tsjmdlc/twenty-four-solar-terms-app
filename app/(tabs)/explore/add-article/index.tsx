// app/(tabs)/explore/add-article/index.tsx
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Alert,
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
  HelperText,
  Menu,
  Snackbar,
  Text,
  TextInput,
  useTheme,
} from 'react-native-paper';

import { CustomHeader } from '@/components/CustomHeader';
// 导入文章数据（用于获取最大的ID）
import recommendedArticles from '@/data/recommended-articles';

export default function AddArticlePage() {
  const navigation = useNavigation();
  const paperTheme = useTheme();
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';

  // 表单状态
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    description: '',
    content: '',
    author: '',
    category: '',
    season: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [seasonMenuVisible, setSeasonMenuVisible] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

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

  // 使用正确的 ref 类型
  const contentInputRef = useRef<any>(null);

  // 季节选项
  const seasonOptions = [
    { label: '春', value: '春', color: '#4CAF50' },
    { label: '夏', value: '夏', color: '#FF9800' },
    { label: '秋', value: '秋', color: '#795548' },
    { label: '冬', value: '冬', color: '#2196F3' },
  ];

  // 表单验证
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = '请输入标题';
    } else if (formData.title.trim().length < 2) {
      newErrors.title = '标题至少需要2个字符';
    }

    if (!formData.description.trim()) {
      newErrors.description = '请输入描述';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = '描述至少需要10个字符';
    }

    if (!formData.content.trim()) {
      newErrors.content = '请输入内容';
    } else if (formData.content.trim().length < 50) {
      newErrors.content = '内容至少需要50个字符';
    }

    if (!formData.author.trim()) {
      newErrors.author = '请输入作者';
    }

    if (!formData.category.trim()) {
      newErrors.category = '请输入分类';
    }

    if (!formData.season) {
      newErrors.season = '请选择季节';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 处理输入变化
  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // 清除该字段的错误
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: '',
      }));
    }
  };

  // 处理季节选择
  const handleSeasonSelect = (season: string) => {
    setSeasonMenuVisible(false);
    handleInputChange('season', season);
  };

  // 获取下一个可用的ID
  const getNextArticleId = () => {
    if (!recommendedArticles || recommendedArticles.length === 0) {
      return '1';
    }

    const maxId = Math.max(
      ...recommendedArticles.map((article) => {
        const idNum = parseInt(article.id, 10);
        return Number.isNaN(idNum) ? 0 : idNum;
      }),
    );

    return String(maxId + 1);
  };

  // 处理表单提交
  const handleSubmit = async () => {
    if (!validateForm()) {
      setSnackbarMessage('请检查表单中的错误');
      setSnackbarVisible(true);
      return;
    }

    try {
      setIsSubmitting(true);

      // 创建新的文章对象
      const newArticle = {
        id: getNextArticleId(),
        title: formData.title.trim(),
        subtitle: formData.subtitle.trim(),
        description: formData.description.trim(),
        content: formData.content.trim(),
        author: formData.author.trim(),
        category: formData.category.trim(),
        season: formData.season as '春' | '夏' | '秋' | '冬',
      };

      // 在实际应用中，这里应该调用API保存到数据库
      // 暂时先保存到本地并返回
      console.log('新文章数据:', newArticle);

      // 显示成功消息
      setSnackbarMessage('文章已保存成功！');
      setSnackbarVisible(true);

      // 延迟返回
      setTimeout(() => {
        navigation.goBack();
      }, 1500);
    } catch (error) {
      console.error('保存文章失败:', error);
      setSnackbarMessage('保存失败，请重试');
      setSnackbarVisible(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  // 处理重置
  const handleReset = () => {
    Alert.alert('确认重置', '确定要重置所有内容吗？', [
      { text: '取消', style: 'cancel' },
      {
        text: '确定',
        onPress: () => {
          setFormData({
            title: '',
            subtitle: '',
            description: '',
            content: '',
            author: '',
            category: '',
            season: '',
          });
          setErrors({});
          setSnackbarMessage('表单已重置');
          setSnackbarVisible(true);
        },
      },
    ]);
  };

  // 获取选中季节的颜色
  const getSelectedSeasonColor = () => {
    const selected = seasonOptions.find((opt) => opt.value === formData.season);
    return selected ? selected.color : undefined;
  };

  // 插入 Markdown 语法
  const insertMarkdown = (syntax: string) => {
    const currentText = formData.content;
    const newText = currentText + syntax;

    handleInputChange('content', newText);

    // 聚焦到输入框
    if (contentInputRef.current && contentInputRef.current.focus) {
      contentInputRef.current.focus();
    }
  };

  // Markdown 工具按钮
  const markdownTools = [
    { syntax: '# ', label: 'H1', description: '一级标题' },
    { syntax: '## ', label: 'H2', description: '二级标题' },
    { syntax: '**', label: '粗体', description: '加粗文本' },
    { syntax: '*', label: '斜体', description: '倾斜文本' },
    { syntax: '- ', label: '列表', description: '无序列表' },
    { syntax: '1. ', label: '数字', description: '有序列表' },
    { syntax: '[](url)', label: '链接', description: '插入链接' },
    { syntax: '![](url)', label: '图片', description: '插入图片' },
    { syntax: '> ', label: '引用', description: '引用块' },
    { syntax: '```\n\n```', label: '代码', description: '代码块' },
  ];

  return (
    <SafeAreaView
      className="flex-1 bg-neutral-50 dark:bg-neutral-900"
      style={{ backgroundColor: paperTheme.colors.background }}
    >
      <CustomHeader
        title="添加新文章"
        showSearch={false}
        showBack
        onBackPress={() => {
          if (Object.values(formData).some((value) => value.trim() !== '')) {
            Alert.alert('确认离开', '您有未保存的内容，确定要离开吗？', [
              { text: '取消', style: 'cancel' },
              { text: '确定', onPress: () => navigation.goBack() },
            ]);
          } else {
            navigation.goBack();
          }
        }}
      />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="p-4">
          {/* 表单标题 */}
          <View className="mb-6">
            <Text
              variant="headlineMedium"
              className="mb-2 font-bold text-gray-900 dark:text-gray-100"
            >
              添加新文章
            </Text>
            <Text
              variant="bodyMedium"
              className="text-gray-600 dark:text-gray-400"
            >
              请填写以下信息来创建新的文章
            </Text>
          </View>

          <Divider className="mb-6" />

          {/* 基本信息部分 */}
          <View className="mb-6">
            <Text
              variant="titleLarge"
              className="mb-4 font-semibold text-gray-900 dark:text-gray-100"
            >
              基本信息
            </Text>

            {/* 标题 */}
            <View className="mb-4">
              <TextInput
                label="标题 *"
                value={formData.title}
                onChangeText={(text) => handleInputChange('title', text)}
                mode="outlined"
                error={!!errors.title}
                placeholder="请输入文章标题"
                maxLength={100}
              />
              {errors.title && (
                <HelperText type="error" visible>
                  {errors.title}
                </HelperText>
              )}
            </View>

            {/* 副标题 */}
            <View className="mb-4">
              <TextInput
                label="副标题"
                value={formData.subtitle}
                onChangeText={(text) => handleInputChange('subtitle', text)}
                mode="outlined"
                placeholder="请输入文章副标题（可选）"
                maxLength={200}
              />
            </View>

            {/* 描述 */}
            <View className="mb-4">
              <TextInput
                label="描述 *"
                value={formData.description}
                onChangeText={(text) => handleInputChange('description', text)}
                mode="outlined"
                multiline
                numberOfLines={3}
                error={!!errors.description}
                placeholder="请输入文章简短描述"
                maxLength={500}
              />
              {errors.description && (
                <HelperText type="error" visible>
                  {errors.description}
                </HelperText>
              )}
            </View>
          </View>

          {/* 作者和分类部分 */}
          <View className="mb-6">
            <Text
              variant="titleLarge"
              className="mb-4 font-semibold text-gray-900 dark:text-gray-100"
            >
              作者与分类
            </Text>

            <View className="flex-row">
              {/* 作者 */}
              <View className="mr-2 flex-1">
                <TextInput
                  label="作者 *"
                  value={formData.author}
                  onChangeText={(text) => handleInputChange('author', text)}
                  mode="outlined"
                  error={!!errors.author}
                  placeholder="请输入作者名称"
                />
                {errors.author && (
                  <HelperText type="error" visible>
                    {errors.author}
                  </HelperText>
                )}
              </View>

              {/* 分类 */}
              <View className="ml-2 flex-1">
                <TextInput
                  label="分类 *"
                  value={formData.category}
                  onChangeText={(text) => handleInputChange('category', text)}
                  mode="outlined"
                  error={!!errors.category}
                  placeholder="如：养生、美食等"
                />
                {errors.category && (
                  <HelperText type="error" visible>
                    {errors.category}
                  </HelperText>
                )}
              </View>
            </View>

            {/* 季节选择 */}
            <View className="mt-4">
              <Menu
                visible={seasonMenuVisible}
                onDismiss={() => setSeasonMenuVisible(false)}
                anchor={
                  <Button
                    mode="outlined"
                    onPress={() => setSeasonMenuVisible(true)}
                    style={{
                      borderColor: getSelectedSeasonColor(),
                      borderWidth: 2,
                    }}
                    textColor={getSelectedSeasonColor()}
                    contentStyle={{ justifyContent: 'space-between' }}
                  >
                    {formData.season
                      ? `季节：${formData.season}`
                      : '选择季节 *'}
                  </Button>
                }
              >
                {seasonOptions.map((option) => (
                  <Menu.Item
                    key={option.value}
                    onPress={() => handleSeasonSelect(option.value)}
                    title={option.label}
                    style={{ minWidth: 200 }}
                  />
                ))}
              </Menu>
              {errors.season && (
                <HelperText type="error" visible>
                  {errors.season}
                </HelperText>
              )}
            </View>
          </View>

          {/* 内容编辑器部分 */}
          <View className="mb-6">
            <View className="mb-4 flex-row items-center justify-between">
              <Text
                variant="titleLarge"
                className="font-semibold text-gray-900 dark:text-gray-100"
              >
                文章内容 *
              </Text>
              <View className="flex-row items-center">
                <MaterialIcons
                  name="info"
                  size={16}
                  color={paperTheme.colors.onSurfaceVariant}
                />
                <Text
                  variant="bodySmall"
                  className="ml-1 text-gray-600 dark:text-gray-400"
                >
                  支持Markdown格式
                </Text>
              </View>
            </View>

            {/* Markdown工具条 */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              className="mb-3"
            >
              <View className="flex-row gap-2 pb-2">
                {markdownTools.map((tool, index) => (
                  <Chip
                    key={index}
                    mode="outlined"
                    onPress={() => insertMarkdown(tool.syntax)}
                    style={{ backgroundColor: paperTheme.colors.surface }}
                    textStyle={{ fontSize: 12 }}
                    compact
                  >
                    {tool.label}
                  </Chip>
                ))}
              </View>
            </ScrollView>

            {/* Markdown编辑器 */}
            <View
              style={{
                minHeight: 300,
                borderRadius: 4,
                borderWidth: 1,
                borderColor: isDarkMode ? '#374151' : '#D1D5DB',
                overflow: 'hidden',
              }}
            >
              <TextInput
                ref={contentInputRef}
                value={formData.content}
                onChangeText={(text) => handleInputChange('content', text)}
                mode="outlined"
                multiline
                error={!!errors.content}
                style={{
                  minHeight: 300,
                  backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF',
                  textAlignVertical: 'top',
                }}
                placeholder="请输入文章内容，支持Markdown语法..."
                placeholderTextColor={
                  isDarkMode ? '#9CA3AF' : paperTheme.colors.onSurfaceVariant
                }
                outlineStyle={{ borderWidth: 0 }}
                textColor={isDarkMode ? '#E5E7EB' : '#374151'}
              />
            </View>
            {errors.content && (
              <HelperText type="error" visible style={{ marginTop: 8 }}>
                {errors.content}
              </HelperText>
            )}

            {/* Markdown提示 */}
            <View
              style={{
                marginTop: 16,
                padding: 12,
                backgroundColor: isDarkMode
                  ? 'rgba(59, 130, 246, 0.1)'
                  : '#DBEAFE',
                borderRadius: 8,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 8,
                }}
              >
                <MaterialIcons name="lightbulb" size={18} color="#3B82F6" />
                <Text
                  style={{
                    marginLeft: 8,
                    fontWeight: '600',
                    color: isDarkMode ? '#93C5FD' : '#1D4ED8',
                  }}
                >
                  Markdown语法提示：
                </Text>
              </View>
              <View style={{ gap: 4 }}>
                {[
                  { syntax: '# 一级标题', desc: '一级标题' },
                  { syntax: '## 二级标题', desc: '二级标题' },
                  { syntax: '**粗体文本**', desc: '加粗' },
                  { syntax: '*斜体文本*', desc: '倾斜' },
                  { syntax: '- 列表项', desc: '无序列表' },
                  { syntax: '1. 列表项', desc: '有序列表' },
                  { syntax: '[链接文本](https://example.com)', desc: '超链接' },
                  { syntax: '![图片描述](图片地址)', desc: '插入图片' },
                ].map((item, index) => (
                  <View
                    key={index}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginBottom: 4,
                    }}
                  >
                    <Text
                      style={{
                        fontFamily: 'monospace',
                        backgroundColor: isDarkMode ? '#374151' : '#F3F4F6',
                        color: isDarkMode ? '#E5E7EB' : '#374151',
                        paddingHorizontal: 8,
                        paddingVertical: 4,
                        borderRadius: 4,
                        marginRight: 8,
                        fontSize: 12,
                      }}
                    >
                      {item.syntax}
                    </Text>
                    <Text
                      style={{
                        color: isDarkMode ? '#D1D5DB' : '#6B7280',
                        fontSize: 12,
                      }}
                    >
                      {item.desc}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* 内容预览（可选） */}
          {formData.content && (
            <View style={{ marginBottom: 24 }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 16,
                }}
              >
                <Text
                  variant="titleLarge"
                  style={{
                    fontWeight: '600',
                    color: isDarkMode ? '#F9FAFB' : '#111827',
                  }}
                >
                  内容预览
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <MaterialIcons
                    name="preview"
                    size={16}
                    color={paperTheme.colors.onSurfaceVariant}
                  />
                  <Text
                    style={{
                      marginLeft: 4,
                      color: isDarkMode ? '#9CA3AF' : '#6B7280',
                      fontSize: 12,
                    }}
                  >
                    实时预览
                  </Text>
                </View>
              </View>

              <View
                style={{
                  padding: 16,
                  backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF',
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: isDarkMode ? '#374151' : '#E5E7EB',
                  minHeight: 200,
                  maxHeight: 400,
                }}
              >
                <ScrollView
                  showsVerticalScrollIndicator
                  style={{ maxHeight: 368 }}
                >
                  <Markdown style={markdownStyle}>
                    {formData.content.length > 1000
                      ? `${formData.content.substring(
                          0,
                          1000,
                        )}\n\n---\n\n*（预览前1000个字符，共${
                          formData.content.length
                        }个字符）*`
                      : formData.content}
                  </Markdown>
                </ScrollView>

                {/* 字符统计信息 */}
                <View
                  style={{
                    marginTop: 12,
                    paddingTop: 8,
                    borderTopWidth: 1,
                    borderTopColor: isDarkMode ? '#374151' : '#E5E7EB',
                  }}
                >
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <View
                      style={{ flexDirection: 'row', alignItems: 'center' }}
                    >
                      <MaterialIcons
                        name="text-fields"
                        size={16}
                        color={paperTheme.colors.onSurfaceVariant}
                      />
                      <Text
                        style={{
                          marginLeft: 4,
                          color: isDarkMode ? '#9CA3AF' : '#6B7280',
                          fontSize: 12,
                        }}
                      >
                        {formData.content.length} 字符
                      </Text>
                    </View>

                    {formData.content.length > 1000 && (
                      <Chip
                        mode="outlined"
                        style={{
                          backgroundColor: isDarkMode
                            ? 'rgba(59, 130, 246, 0.1)'
                            : '#DBEAFE',
                          borderColor: isDarkMode ? '#3B82F6' : '#3B82F6',
                        }}
                        textStyle={{
                          fontSize: 10,
                          color: isDarkMode ? '#93C5FD' : '#1D4ED8',
                        }}
                      >
                        预览限制 1000 字符
                      </Chip>
                    )}
                  </View>
                </View>
              </View>

              {/* 预览帮助信息 */}
              {formData.content.length > 1000 && (
                <View
                  style={{
                    marginTop: 8,
                    padding: 8,
                    backgroundColor: isDarkMode
                      ? 'rgba(249, 115, 22, 0.1)'
                      : '#FFEDD5',
                    borderRadius: 4,
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                  }}
                >
                  <MaterialIcons
                    name="info"
                    size={16}
                    color="#F97316"
                    style={{ marginTop: 2, marginRight: 8 }}
                  />
                  <Text
                    style={{
                      color: isDarkMode ? '#FB923C' : '#9A3412',
                      fontSize: 12,
                      flex: 1,
                    }}
                  >
                    长内容预览受限，完整内容将在发布后显示
                  </Text>
                </View>
              )}
            </View>
          )}

          {/* 操作按钮 */}
          <View
            style={{
              marginTop: 24,
              paddingTop: 24,
              borderTopWidth: 1,
              borderTopColor: isDarkMode ? '#374151' : '#E5E7EB',
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                gap: 16,
              }}
            >
              <Button
                mode="outlined"
                onPress={handleReset}
                style={{ flex: 1 }}
                contentStyle={{ paddingVertical: 8 }}
                disabled={isSubmitting}
                textColor={paperTheme.colors.error}
              >
                重置
              </Button>
              <Button
                mode="contained"
                onPress={handleSubmit}
                style={{ flex: 1 }}
                contentStyle={{ paddingVertical: 8 }}
                loading={isSubmitting}
                disabled={isSubmitting}
              >
                发布文章
              </Button>
            </View>
          </View>

          {/* 表单状态信息 */}
          <View
            style={{
              marginTop: 16,
              padding: 12,
              backgroundColor: isDarkMode ? '#374151' : '#F9FAFB',
              borderRadius: 8,
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 8,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <MaterialIcons
                  name="check-circle"
                  size={18}
                  color={
                    Object.keys(errors).length === 0
                      ? '#10B981'
                      : paperTheme.colors.error
                  }
                />
                <Text
                  style={{
                    marginLeft: 8,
                    color: isDarkMode ? '#9CA3AF' : '#6B7280',
                    fontSize: 12,
                  }}
                >
                  表单状态
                </Text>
              </View>
              <Chip
                mode="flat"
                style={{
                  backgroundColor:
                    Object.keys(errors).length === 0 ? '#D1FAE5' : '#FEE2E2',
                }}
                textStyle={{
                  color:
                    Object.keys(errors).length === 0 ? '#065F46' : '#991B1B',
                  fontSize: 12,
                }}
              >
                {Object.keys(errors).length === 0
                  ? '✓ 验证通过'
                  : `✗ ${Object.keys(errors).length} 个错误`}
              </Chip>
            </View>
            <Text
              style={{
                color: isDarkMode ? '#9CA3AF' : '#6B7280',
                fontSize: 12,
              }}
            >
              {Object.keys(errors).length === 0
                ? '所有必填项已填写，可以提交'
                : '请修正上述错误后再提交'}
            </Text>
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
