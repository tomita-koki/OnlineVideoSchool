import { Card } from "./ui/card";
import { Star } from "lucide-react";
import { motion } from "motion/react";

const reviews = [
  {
    name: "田中 美咲",
    role: "フリーランス動画クリエイター",
    image: "https://images.unsplash.com/photo-1603247987910-b0cfbf33c2e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBhc2lhbiUyMHdvbWFuJTIwbG9uZyUyMGhhaXJ8ZW58MXx8fHwxNzYwODY4Nzc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    content: "完全未経験からスタートしましたが、メンターの丁寧なサポートのおかげで、卒業後すぐにフリーランスとして活動できるようになりました。特に実践的な課題が役立ちました。",
    rating: 5,
  },
  {
    name: "佐藤 健太",
    role: "映像制作会社勤務",
    image: "https://images.unsplash.com/photo-1632653223454-ca18a3777b41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGphcGFuZXNlJTIwbWFuJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2MDg2ODc3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    content: "働きながらでも無理なく学習できるカリキュラム設計が素晴らしいです。6ヶ月間で想像以上のスキルアップができ、希望していた映像制作会社への転職も実現できました。",
    rating: 5,
  },
  {
    name: "鈴木 愛理",
    role: "YouTubeクリエイター",
    image: "https://images.unsplash.com/photo-1758518727888-ffa196002e59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvbWFuJTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYwODI0ODUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    content: "自分のYouTubeチャンネルの編集スキルを向上させたくて受講しました。AfterEffectsでのモーショングラフィックスなど、プロレベルの技術が身につき、チャンネル登録者数も2倍に！",
    rating: 4,
  },
  {
    name: "山本 大輔",
    role: "企業内動画制作担当",
    image: "https://images.unsplash.com/photo-1561065533-316e3142d586?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHN0dWRlbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjA4MTQ0ODh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    content: "企業のマーケティング部で動画制作を任されることになり、急遽スキルが必要になりました。短期間で実務レベルまで到達でき、社内からも高い評価を得られています。",
    rating: 5,
  },
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-24 bg-gradient-to-b from-purple-50/30 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4 px-6 py-2 bg-purple-100 text-purple-700 rounded-full">
            受講生の声
          </div>
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">
            卒業生のリアルな声
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            多くの受講生が、夢を実現させています。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-8 h-full border-purple-100 hover:shadow-xl transition-all bg-white">
                <div className="flex items-start gap-4 mb-6">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-16 h-16 rounded-full object-cover object-center ring-2 ring-purple-200"
                    style={{ objectPosition: 'center 30%' }}
                  />
                  <div className="flex-1">
                    <h4 className="text-gray-900 mb-1">{review.name}</h4>
                    <p className="text-purple-600 text-sm">{review.role}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                <p className="text-gray-600 leading-relaxed">{review.content}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
