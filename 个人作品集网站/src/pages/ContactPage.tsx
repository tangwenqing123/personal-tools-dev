import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Twitter, Linkedin, MapPin, Send, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitStatus('success');
    setFormData({ name: '', email: '', message: '' });
    
    setTimeout(() => setSubmitStatus('idle'), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    { icon: Mail, label: '邮箱', value: 'contact@example.com', link: 'mailto:contact@example.com' },
    { icon: Github, label: 'GitHub', value: '@username', link: '#' },
    { icon: Twitter, label: 'Twitter', value: '@username', link: '#' },
    { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/username', link: '#' },
    { icon: MapPin, label: '位置', value: '北京市朝阳区', link: null },
  ];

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
              联系方式
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            有任何问题或合作意向，欢迎与我联系
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-semibold text-white mb-6">联系方式</h2>
            <div className="space-y-4">
              {contactInfo.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.link || undefined}
                  whileHover={{ x: 5 }}
                  className={`flex items-center gap-4 p-4 bg-dark-card rounded-xl border border-white/10 ${
                    item.link ? 'hover:border-accent-start/50 transition-colors cursor-pointer' : ''
                  }`}
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-accent-start/20 to-accent-middle/20 flex items-center justify-center">
                    <item.icon className="text-accent-middle" size={24} />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">{item.label}</p>
                    <p className="text-white">{item.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-accent-start/10 to-accent-end/10 rounded-xl border border-accent-start/30">
              <h3 className="text-white font-medium mb-2">期待您的来信</h3>
              <p className="text-gray-400 text-sm">
                无论是项目合作、技术交流还是求职咨询，我都很乐意与您沟通。
                请填写右侧表单或直接发送邮件给我。
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-semibold text-white mb-6">发送消息</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-gray-400 text-sm mb-2">
                  姓名 *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-dark-card border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-start transition-colors"
                  placeholder="请输入您的姓名"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-400 text-sm mb-2">
                  邮箱 *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-dark-card border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-start transition-colors"
                  placeholder="请输入您的邮箱"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-400 text-sm mb-2">
                  消息内容 *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-dark-card border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-start transition-colors resize-none"
                  placeholder="请输入您想说的话..."
                />
              </div>
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 bg-gradient-to-r from-accent-start via-accent-middle to-accent-end rounded-xl text-white font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : submitStatus === 'success' ? (
                  <>
                    <CheckCircle size={20} />
                    发送成功
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    发送消息
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
