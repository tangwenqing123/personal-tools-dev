import { Project } from '../types';

export const projects: Project[] = [
  {
    id: '1',
    name: '电商平台前端重构',
    description: '使用 React + TypeScript + Tailwind CSS 重构现有电商平台，提升页面加载速度 40%，优化用户体验。',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=modern%20e-commerce%20website%20dashboard%20with%20dark%20theme%20and%20gradient%20accents&image_size=landscape_16_9',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit'],
    link: '#',
    github: '#',
    date: '2024-12',
    category: 'frontend'
  },
  {
    id: '2',
    name: '智能客服系统',
    description: '基于 Node.js + WebSocket 构建的实时客服系统，支持多渠道消息分发和智能路由。',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=customer%20support%20chat%20interface%20with%20dark%20theme%20and%20gradient%20buttons&image_size=landscape_16_9',
    technologies: ['Node.js', 'WebSocket', 'MongoDB', 'Express'],
    link: '#',
    github: '#',
    date: '2024-10',
    category: 'backend'
  },
  {
    id: '3',
    name: '数据可视化平台',
    description: '企业级数据可视化平台，支持多种图表类型和实时数据更新，帮助企业快速洞察业务数据。',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=data%20visualization%20dashboard%20with%20charts%20and%20graphs%20dark%20theme&image_size=landscape_16_9',
    technologies: ['React', 'D3.js', 'Python', 'PostgreSQL'],
    link: '#',
    github: '#',
    date: '2024-08',
    category: 'fullstack'
  },
  {
    id: '4',
    name: '移动端健康管理App',
    description: '跨平台健康管理应用，支持步数统计、心率监测、睡眠分析等功能。',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=health%20fitness%20mobile%20app%20interface%20dark%20theme%20modern%20design&image_size=portrait_16_9',
    technologies: ['React Native', 'TypeScript', 'Firebase', 'Redux'],
    link: '#',
    github: '#',
    date: '2024-06',
    category: 'mobile'
  },
  {
    id: '5',
    name: '企业内部管理系统',
    description: '为大型企业定制的内部管理系统，包含权限管理、审批流程、报表统计等模块。',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=enterprise%20management%20system%20dashboard%20dark%20theme%20professional&image_size=landscape_16_9',
    technologies: ['Vue.js', 'Java', 'MySQL', 'Spring Boot'],
    link: '#',
    github: '#',
    date: '2024-04',
    category: 'fullstack'
  },
  {
    id: '6',
    name: '在线教育平台',
    description: '支持视频课程、在线测验、学习进度追踪的在线教育平台。',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=online%20education%20learning%20platform%20dark%20theme%20video%20player&image_size=landscape_16_9',
    technologies: ['Next.js', 'TypeScript', 'AWS', 'PostgreSQL'],
    link: '#',
    github: '#',
    date: '2024-02',
    category: 'fullstack'
  }
];
