import { Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <h3 className="text-white text-xl mb-4">クリエイトアカデミー</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              6ヶ月で動画クリエイターを目指すオンラインスクール。実践的なカリキュラムとプロのメンターサポートで、あなたの創造力を仕事に変えます。
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-purple-600 rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-purple-600 rounded-full flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-purple-600 rounded-full flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-4">クイックリンク</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#features" className="hover:text-purple-400 transition-colors">
                  カリキュラム
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-purple-400 transition-colors">
                  料金プラン
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-purple-400 transition-colors">
                  受講生の声
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-purple-400 transition-colors">
                  よくある質問
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-purple-400 transition-colors">
                  無料相談
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white mb-4">サポート</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  お問い合わせ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  利用規約
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  プライバシーポリシー
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  特定商取引法に基づく表記
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  運営会社
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white mb-4">お問い合わせ</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-gray-400 text-xs mb-1">メール</div>
                  <a
                    href="mailto:info@create-academy.jp"
                    className="hover:text-purple-400 transition-colors"
                  >
                    info@create-academy.jp
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-gray-400 text-xs mb-1">電話</div>
                  <a
                    href="tel:0120-123-456"
                    className="hover:text-purple-400 transition-colors"
                  >
                    0120-123-456
                  </a>
                  <div className="text-gray-500 text-xs mt-1">
                    平日 10:00 - 18:00
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-gray-400 text-xs mb-1">所在地</div>
                  <div>東京都渋谷区1-2-3</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <div>© 2025 クリエイトアカデミー All rights reserved.</div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-purple-400 transition-colors">
                利用規約
              </a>
              <a href="#" className="hover:text-purple-400 transition-colors">
                プライバシーポリシー
              </a>
              <a href="#" className="hover:text-purple-400 transition-colors">
                Cookie設定
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
