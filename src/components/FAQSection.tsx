import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { motion } from "motion/react";

const faqs = [
  {
    question: "完全未経験でも受講できますか？",
    answer:
      "はい、もちろんです。受講生の約70%が完全未経験からスタートしています。基礎から丁寧に指導しますので、パソコンの基本操作ができれば問題ありません。",
  },
  {
    question: "どのくらいの学習時間が必要ですか？",
    answer:
      "週に10〜15時間の学習時間を推奨しています。平日は1日1〜2時間、週末にまとめて学習するスタイルでも十分に習得可能です。ご自身のペースで進められます。",
  },
  {
    question: "必要な機材やソフトウェアは何ですか？",
    answer:
      "Windows PC（推奨スペック：メモリ16GB以上）またはMacが必要です。Adobe Creative Cloudは学生・教職員版を特別価格でご案内しています。詳細は無料相談でお伝えします。",
  },
  {
    question: "卒業後のサポートはありますか？",
    answer:
      "一括プランの場合、卒業後3ヶ月間の無料相談サポートが付いています。また、卒業生限定のコミュニティで情報交換や案件の紹介も行っています。",
  },
  {
    question: "仕事をしながらでも受講できますか？",
    answer:
      "はい、可能です。全ての授業が録画されており、24時間いつでもアクセス可能です。多くの受講生が働きながら、または大学に通いながら学習しています。",
  },
  {
    question: "途中で退会することはできますか？",
    answer:
      "月額プランの場合、いつでも退会可能です（翌月から課金停止）。一括プランの場合は返金対応となりますが、受講期間によって返金額が異なります。詳細は利用規約をご確認ください。",
  },
  {
    question: "就職・転職のサポートはありますか？",
    answer:
      "一括プランには就職・転職サポートが含まれています。ポートフォリオの添削、履歴書・職務経歴書の作成支援、面接対策などを行います。また、提携企業への紹介も行っています。",
  },
  {
    question: "無料相談や体験はありますか？",
    answer:
      "はい、無料のオンライン相談会を随時開催しています。カリキュラムの詳細説明やキャリア相談、質問にお答えします。お気軽にお申し込みください。",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-purple-50/30 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4 px-6 py-2 bg-purple-100 text-purple-700 rounded-full">
            FAQ
          </div>
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">
            よくある質問
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            受講を検討されている方からよくいただく質問をまとめました。
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-purple-100 rounded-lg px-6 bg-white"
              >
                <AccordionTrigger className="text-left text-gray-900 hover:text-purple-600">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600">
            その他のご質問は、
            <a
              href="#contact"
              className="text-purple-600 hover:text-purple-700 underline ml-1"
            >
              お問い合わせフォーム
            </a>
            からお気軽にどうぞ。
          </p>
        </motion.div>
      </div>
    </section>
  );
}
