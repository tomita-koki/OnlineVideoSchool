import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Check } from "lucide-react";
import { motion } from "motion/react";

const plans = [
  {
    name: "月額プラン",
    price: "58,000",
    period: "月",
    description: "毎月の支払いで柔軟にスタート",
    features: [
      "全カリキュラムへのアクセス",
      "週1回のメンター面談",
      "24時間質問サポート",
      "コミュニティアクセス",
      "課題フィードバック",
      "録画授業アーカイブ",
    ],
    popular: false,
  },
  {
    name: "一括プラン",
    price: "298,000",
    period: "6ヶ月",
    originalPrice: "348,000",
    description: "50,000円お得な一括払い",
    features: [
      "全カリキュラムへのアクセス",
      "週1回のメンター面談",
      "24時間質問サポート",
      "コミュニティアクセス",
      "課題フィードバック",
      "録画授業アーカイブ",
      "ポートフォリオ制作サポート",
      "就職・転職サポート",
      "卒業後3ヶ月間の無料相談",
    ],
    popular: true,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-white to-purple-50/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4 px-6 py-2 bg-purple-100 text-purple-700 rounded-full">
            料金プラン
          </div>
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">
            シンプルな料金体系
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            あなたのライフスタイルに合わせて選べる2つのプラン。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card
                className={`p-8 h-full relative ${
                  plan.popular
                    ? "border-2 border-purple-500 shadow-2xl shadow-purple-100"
                    : "border-purple-100"
                }`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-1">
                    おすすめ
                  </Badge>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-sm mb-6">{plan.description}</p>

                  <div className="flex items-end justify-center gap-2">
                    {plan.originalPrice && (
                      <span className="text-gray-400 line-through text-xl">
                        ¥{plan.originalPrice}
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl text-purple-600">¥{plan.price}</span>
                    <span className="text-gray-600">/ {plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-purple-600" />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full py-6 ${
                    plan.popular
                      ? "bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white"
                      : "bg-white text-purple-600 border-2 border-purple-500 hover:bg-purple-50"
                  }`}
                >
                  このプランで申し込む
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600">
            ※ 分割払いもご相談可能です。お気軽にお問い合わせください。
          </p>
        </motion.div>
      </div>
    </section>
  );
}
