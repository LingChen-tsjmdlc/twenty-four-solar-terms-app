# 二十四节气 APP

本项目基于 [React Native Boilerplate](https://github.com/ixartz/React-Native-Boilerplate) 改造，使用 **Expo + Expo Router + NativeWind** 构建，旨在快速启动 React Native 项目，并支持现代路由和样式管理。

---

## 项目特点

- **Expo Router**：使用文件路由方式管理页面，类似 Next.js `app` 路由。
- **NativeWind**：Tailwind CSS 风格的 React Native 样式。
- **可复用组件**：`src/templates` 目录存放可复用组件。
- **现代开发体验**：支持热重载、快速调试和跨平台开发（iOS / Android / Web）。

---

## 目录结构

```

.
├─ app/                    # 页面路由目录
│  ├─ _layout.tsx          # 路由布局，相当于 Next.js 的 layout.tsx
│  ├─ index.tsx            # 首页路由页面，相当于 Next.js 的 page.tsx
├─ src/
│  ├─ templates/           # 可复用组件目录
│  │  └─ Welcome.tsx       # 示例组件
├─ assets/                 # 图片、图标、Splash 等资源
├─ package.json
├─ tsconfig.json
└─ README.md

````

### 对应关系

| Expo Router             | Next.js             | 功能说明                           |
|-------------------------|-------------------|-----------------------------------|
| `app/_layout.tsx`       | `app/layout.tsx`  | 页面布局，包裹所有页面             |
| `app/index.tsx`         | `app/page.tsx`    | 首页页面，调用组件                  |
| `src/templates`         | `components`      | 可复用组件目录                      |

---

## 安装与运行

1. 克隆项目

```bash
git clone <your-repo-url>
cd react-native-boilerplate
````

2. 安装依赖

```bash
yarn install
# 或者 npm install
```


4. 运行项目

```bash
# 启动安卓模拟器
yarn dev:android

# 启动 iOS 模拟器（macOS）
yarn dev:io
```

---

## 使用组件

示例：在首页调用 `Welcome` 组件

```ts
import { Welcome } from '@/templates/Welcome';

export default function Home() {
  return <Welcome />;
}
```

---

## 样式管理

* 使用 **NativeWind**（Tailwind 风格）
* `_layout.tsx` 中初始化：

```ts
import { NativeWindStyleSheet } from 'nativewind';

NativeWindStyleSheet.setOutput({
  default: 'native',
});
```

* 在组件中可以直接使用 `className`：

```tsx
<View className="flex-1 items-center justify-center">
  <Text className="text-lg font-bold">Hello World</Text>
</View>
```

---

## 注意事项

* Expo Router 的布局文件必须以 `_layout.tsx` 命名。
* `app/index.tsx` 对应首页路由，如果需要新增页面，直接在 `app/` 下新增文件即可。
* Web 支持需要额外安装依赖，例如 `react-dom`。
* 建议使用 **VS Code + React Native Tools 插件** 进行开发调试。

---

