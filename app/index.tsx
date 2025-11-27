// app/index.tsx
import { Welcome } from '@/templates/Welcome';

// 现在 Welcome 组件自己处理跳转，不需要额外的按钮
const Home = () => {
  return <Welcome />;
};

export default Home;
