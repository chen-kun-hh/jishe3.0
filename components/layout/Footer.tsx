'use client';

import { Building2, Heart, Github } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-ancient-brown/20 bg-ancient-dark text-ancient-cream">
      <div className="container py-12">
        {/* Brand */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-lg bg-ancient-gold flex items-center justify-center">
              <Building2 className="w-6 h-6 text-ancient-dark" />
            </div>
            <span className="text-xl font-bold font-serif">桥连古居 数以绘之</span>
          </div>
          <p className="text-ancient-cream/70 max-w-md leading-relaxed">
            弘扬中华优秀古建筑文化，通过数据可视化技术展示中国古代桥梁、民居等建筑瑰宝，
            挖掘冷门但高价值的文化潜力城市。
          </p>
        </div>

        {/* Links, Sources, and Books */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-ancient-gold">快速链接</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-ancient-cream/70 hover:text-ancient-gold transition-colors">
                  首页
                </Link>
              </li>
              <li>
                <Link href="/bridges" className="text-ancient-cream/70 hover:text-ancient-gold transition-colors">
                  梁上飞虹
                </Link>
              </li>
              <li>
                <Link href="/dwellings" className="text-ancient-cream/70 hover:text-ancient-gold transition-colors">
                  檐下人家
                </Link>
              </li>
              <li>
                <Link href="/bridges-dwellings" className="text-ancient-cream/70 hover:text-ancient-gold transition-colors">
                  桥连古居
                </Link>
              </li>
              <li>
                <Link href="/analysis" className="text-ancient-cream/70 hover:text-ancient-gold transition-colors">
                  数据分析
                </Link>
              </li>
            </ul>
          </div>

          {/* Data Sources */}
          <div>
            <h3 className="font-semibold mb-4 text-ancient-gold">数据来源</h3>
            <ul className="space-y-2 text-ancient-cream/70">
              <li><a href="https://w-bridge.wiki" className="text-ancient-cream/70 hover:text-ancient-gold transition-colors" target="_blank" rel="noopener noreferrer">闽浙木拱桥数据库</a></li>
              <li><a href="https://data.casearth.cn" className="text-ancient-cream/70 hover:text-ancient-gold transition-colors" target="_blank" rel="noopener noreferrer">古建筑三维建模数据集</a></li>
              <li><a href="https://geodoi.ac.cn" className="text-ancient-cream/70 hover:text-ancient-gold transition-colors" target="_blank" rel="noopener noreferrer">广东方形围合族落数据集</a></li>
              <li>中国文化遗产研究院</li>
              <li>各省文物局、博物馆、全国重点文物保护单位档案</li>
            </ul>
          </div>

          {/* Reference Books */}
          <div>
            <h3 className="font-semibold mb-4 text-ancient-gold">参考书籍</h3>
            <ul className="space-y-2 text-ancient-cream/70">
              <li>《中国古桥史》 孔庆普</li>
              <li>《中国石拱桥》 茅以升</li>
              <li>《中国古桥科技史》 罗英、茅以升</li>
              <li>《中国桥梁技术史》</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-8 border-t border-ancient-cream/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-ancient-cream/50 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-ancient-red fill-ancient-red" /> for Chinese Culture
          </p>
          
          <p className="font-semibold mb-4 text-ancient-gold">
            身临文物历史遗胜，承载建筑汇古灵辉
          </p>
        </div>
      </div>
    </footer>
  );
}