import { Card } from "./ui/card";
import { Video, Users, Clock, Award, Laptop, MessageSquare } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: Users,
    title: "専属メンター制度",
    description: "現役プロクリエイターがあなた専属でサポート。週1回のオンライン面談で、成長を加速させます。",
  },
  {
    icon: Video,
    title: "実践型カリキュラム",
    description: "企業案件を想定した実践的な課題で、現場で即戦力となるスキルを習得できます。",
  },
  {
    icon: Clock,
    title: "柔軟なスケジュール",
    description: "24時間アクセス可能な教材と録画授業で、仕事や学業と両立しながら学習できます。",
  },
  {
    icon: Laptop,
    title: "最新ツール対応",
    description: "Adobe Premiere Pro、After Effects、DaVinci Resolveなど、業界標準ツールを網羅。",
  },
  {
    icon: Award,
    title: "ポートフォリオ制作",
    description: "卒業時には、就職・フリーランス活動に使える質の高いポートフォリオが完成します。",
  },
  {
    icon: MessageSquare,
    title: "コミュニティサポート",
    description: "受講生同士の交流グループで情報交換。卒業後もつながり続けられます。",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-gradient-to-b from-white to-purple-50/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4 px-6 py-2 bg-purple-100 text-purple-700 rounded-full">
            特徴
          </div>
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">
            クリエイトアカデミーの特徴
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            あなたの創造力を最大限に引き出す、充実した学習環境を提供します。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-8 h-full border-purple-100 hover:border-purple-300 transition-all hover:shadow-xl hover:shadow-purple-100/50 bg-white/80 backdrop-blur-sm">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
