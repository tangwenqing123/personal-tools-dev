import { motion } from 'framer-motion';
import { skills, skillCategories } from '../data/skills';

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function AboutPage() {
  const getCategorySkills = (categoryId: string) => {
    return skills.filter((skill) => skill.category === categoryId);
  };

  return (
    <section className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-accent-start via-accent-middle to-accent-end bg-clip-text text-transparent">
              关于我
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            了解更多关于我的背景、技能和经历
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 mb-16"
        >
          <div>
            <h2 className="text-2xl font-semibold text-white mb-6">个人介绍</h2>
            <div className="space-y-4 text-gray-400">
              <p>
                我是一名充满热情的全栈开发者，拥有5年以上的软件开发经验。
                我热爱创造优雅的数字体验，专注于构建高性能、可扩展的Web应用。
              </p>
              <p>
                我的技术栈涵盖前端和后端开发，熟悉现代Web开发的最佳实践。
                我善于团队协作，能够快速学习新技术，并将其应用到实际项目中。
              </p>
              <p>
                在业余时间，我喜欢开源贡献、技术博客写作，以及探索新兴技术。
                我相信技术可以改变世界，致力于用代码创造价值。
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-white mb-6">工作经历</h2>
            <div className="space-y-6">
              <div className="bg-dark-card rounded-xl p-6 border border-white/10">
                <h3 className="text-white font-medium mb-2">高级前端工程师</h3>
                <p className="text-accent-middle text-sm mb-2">2022 - 至今</p>
                <p className="text-gray-400 text-sm">
                  负责大型电商平台的前端架构设计和开发，带领团队完成多个核心功能模块。
                </p>
              </div>
              <div className="bg-dark-card rounded-xl p-6 border border-white/10">
                <h3 className="text-white font-medium mb-2">全栈开发者</h3>
                <p className="text-accent-middle text-sm mb-2">2020 - 2022</p>
                <p className="text-gray-400 text-sm">
                  独立负责多个Web应用的全栈开发，从需求分析到部署上线。
                </p>
              </div>
              <div className="bg-dark-card rounded-xl p-6 border border-white/10">
                <h3 className="text-white font-medium mb-2">前端开发实习生</h3>
                <p className="text-accent-middle text-sm mb-2">2019 - 2020</p>
                <p className="text-gray-400 text-sm">
                  参与企业级管理系统的开发，学习并实践现代前端技术栈。
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-semibold text-white mb-8 text-center">技能列表</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category) => (
              <motion.div
                key={category.id}
                variants={item}
                className="bg-dark-card rounded-xl p-6 border border-white/10"
              >
                <h3 className="text-white font-medium mb-4">{category.name}</h3>
                <div className="space-y-4">
                  {getCategorySkills(category.id).map((skill) => (
                    <div key={skill.id}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-300">{skill.name}</span>
                        <span className="text-accent-middle">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                          className="h-full bg-gradient-to-r from-accent-start to-accent-middle rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-semibold text-white mb-8 text-center">教育背景</h2>
          <div className="flex flex-col items-center">
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-start to-accent-end" />
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-accent-start to-accent-middle flex items-center justify-center text-white font-bold flex-shrink-0">
                    2019
                  </div>
                  <div className="bg-dark-card rounded-xl p-6 border border-white/10">
                    <h3 className="text-white font-medium mb-1">本科 - 计算机科学与技术</h3>
                    <p className="text-gray-400 text-sm">某重点大学</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-accent-start to-accent-middle flex items-center justify-center text-white font-bold flex-shrink-0">
                    2015
                  </div>
                  <div className="bg-dark-card rounded-xl p-6 border border-white/10">
                    <h3 className="text-white font-medium mb-1">高中 - 理科</h3>
                    <p className="text-gray-400 text-sm">某市重点中学</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
