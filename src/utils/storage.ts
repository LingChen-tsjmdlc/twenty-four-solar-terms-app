// utils/storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

// 存储文章状态
export const saveArticleState = async (
  articleId: string,
  key: string,
  value: any,
) => {
  try {
    const storageKey = `article_${articleId}_${key}`;
    await AsyncStorage.setItem(storageKey, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error('保存文章状态失败:', error);
    return false;
  }
};

// 获取文章状态
export const getArticleState = async (articleId: string, key: string) => {
  try {
    const storageKey = `article_${articleId}_${key}`;
    const value = await AsyncStorage.getItem(storageKey);
    return value ? JSON.parse(value) : false;
  } catch (error) {
    console.error('获取文章状态失败:', error);
    return false;
  }
};

// 删除文章状态
export const removeArticleState = async (articleId: string, key: string) => {
  try {
    const storageKey = `article_${articleId}_${key}`;
    await AsyncStorage.removeItem(storageKey);
    return true;
  } catch (error) {
    console.error('删除文章状态失败:', error);
    return false;
  }
};
