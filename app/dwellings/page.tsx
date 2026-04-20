'use client';

import { useState, Suspense, lazy } from 'react';
import { Building2, Home, Mountain, Sun, Tent, X, ChevronDown, ChevronUp } from 'lucide-react';
import { LoadingSpinner } from '@/components/common';
import Image from 'next/image';

// 懒加载地图组件
const DwellingMap = lazy(() => import('@/components/map/DwellingMap').then(m => ({ default: m.DwellingMap })));

// 民居图片映射
const dwellingImages: Record<string, string> = {
  '乔家大院': '/images/qiaojiadayuan-dwelling.jpg',
  '平遥古城': '/images/pingyao-dwelling.jpg',
  '徽州古村落': '/images/huizhou-dwelling.jpg',
  '丽江古城': '/images/lijiang-dwelling.jpg',
  '福建土楼（永定）': '/images/tulou-yongding-dwelling.jpg',
  '福建土楼（南靖）': '/images/tulou-nanjing-dwelling.jpg',
  '西江千户苗寨': '/images/xijiang-dwelling.jpg',
  '凤凰古城吊脚楼': '/images/fenghuang-dwelling.jpg',
  '程阳八寨': '/images/chengyang-dwelling.jpg',
  '延安窑洞': '/images/yaodong-dwelling.jpg',
  '榆林窑洞': '/images/yulin-dwelling.jpg',
  '呼伦贝尔蒙古包': '/images/hohhot-dwelling.jpg',
  '锡林郭勒蒙古包': '/images/xilingol-dwelling.jpg',
};

const dwellingTypes = [
  {
    type: 'courtyard',
    name: '四合院',
    icon: Home,
    description: '四合院是中国传统民居建筑的典型代表，以北京四合院最为著名。其布局以院落为中心，四面建房，体现了中国传统的家族观念和礼制秩序。',
    features: ['中轴对称', '院落布局', '封闭性强', '等级分明'],
    regions: ['北京', '山西', '陕西'],
    climate: '温带季风气候',
    count: 12,
    examples: [
      { name: '乔家大院', location: '山西晋中', value: 10, detail: '乔家大院始建于清乾隆年间，是清代著名商业金融资本家乔致庸的宅第。大院为全封闭城堡式建筑群，占地8724平方米，建筑面积3870平方米，分为6个大院，内套20个小院，共313间房屋。整个院落呈双"喜"字形，三面临街，四周是高达10余米的全封闭青砖墙。乔家大院以其精美的建筑工艺、丰富的文化内涵和独特的建筑风格，被誉为"北方民居建筑的一颗明珠"，是研究晋商文化的重要实物资料。' },
      { name: '平遥古城', location: '山西晋中', value: 9, detail: '平遥古城始建于西周宣王时期，明洪武三年扩建，距今已有2700多年的历史。古城保存了明清时期县城的基本风貌，是中国汉民族地区现存最为完整的古城。古城内共有各类遗址、古建筑300余处，保存完整的明清民宅近4000座。1997年，平遥古城被列入《世界遗产名录》，是中国仅有的以整座古城申报世界文化遗产获得成功的两座古城市之一。' },
      { name: '徽州古村落', location: '安徽黄山', value: 10, detail: '徽州古村落以宏村、西递为代表，是徽派建筑的典型代表。宏村始建于南宋绍兴年间，现存明清民居140余幢，村落布局呈"牛"形，以月沼为牛胃，以水为牛肠，以四座古桥为牛脚，被誉为"中国画里的乡村"。西递始建于北宋皇佑年间，现存明清民居124幢，以精美的三雕（木雕、砖雕、石雕）艺术闻名于世。2000年，宏村和西递同时被列入《世界遗产名录》。' },
      { name: '丽江古城', location: '云南丽江', value: 9, detail: '丽江古城始建于宋末元初，距今已有800多年历史。古城以四方街为中心，以五花石铺地，以水为魂，家家流水、户户垂杨，是中国历史文化名城之一。古城内的民居建筑融合了纳西、汉、藏、白等民族的建筑特色，形成了独特的建筑风格。1997年，丽江古城被列入《世界遗产名录》，是中国以整座古城申报世界文化遗产获得成功的两座古城市之一。' },
    ],
  },
  {
    type: 'tulou',
    name: '土楼',
    icon: Building2,
    description: '土楼是福建客家人的传统民居，以圆形、方形为主，具有防御功能。世界文化遗产，被誉为"东方古城堡"。',
    features: ['夯土建造', '防御功能', '聚族而居', '冬暖夏凉'],
    regions: ['福建', '广东', '江西'],
    climate: '亚热带季风气候',
    count: 8,
    examples: [
      { name: '福建土楼（永定）', location: '福建龙岩', value: 10, detail: '永定土楼是福建土楼的代表，现存土楼23000多座，其中圆楼360座，方楼4000多座。最著名的承启楼始建于明崇祯年间，历时三代、耗时81年建成，占地5376平方米，直径73米，高4层，内外4环，共400间房间，最多时居住800余人，被誉为"土楼王"。2008年，福建土楼被列入《世界遗产名录》。' },
      { name: '福建土楼（南靖）', location: '福建漳州', value: 10, detail: '南靖土楼现存各类土楼15000多座，其中大型土楼1300多座。田螺坑土楼群由1座方楼、3座圆楼和1座椭圆形楼组成，布局奇特，被形象地称为"四菜一汤"。怀远楼是保存最完好的双环圆土楼，建于清宣统元年，直径38米，高4层，共136间房间。2008年，南靖土楼与永定土楼一起被列入《世界遗产名录》。' },
    ],
  },
  {
    type: 'stilt',
    name: '吊脚楼',
    icon: Mountain,
    description: '吊脚楼是西南少数民族的传统民居，依山而建，底层架空。适应山区地形和潮湿气候，是苗族、侗族、土家族的代表性建筑。',
    features: ['依山而建', '底层架空', '通风防潮', '民族特色'],
    regions: ['贵州', '湖南', '湖北', '重庆'],
    climate: '亚热带湿润气候',
    count: 6,
    examples: [
      { name: '西江千户苗寨', location: '贵州黔东南', value: 9, detail: '西江千户苗寨位于贵州省黔东南苗族侗族自治州雷山县，是中国乃至全世界最大的苗族聚居村寨。寨子依山而建，层层叠叠的吊脚楼顺着山势向上延伸，共有1400多户、6000余人。吊脚楼一般为三层，底层堆放杂物或饲养牲畜，二层住人，三层存放粮食。寨内还有风雨桥、鼓楼等特色建筑，是了解苗族文化的最佳去处。' },
      { name: '凤凰古城吊脚楼', location: '湖南湘西', value: 8, detail: '凤凰古城位于湖南省湘西土家族苗族自治州，是国家历史文化名城。古城内的吊脚楼沿沱江而建，是湘西土家族、苗族传统民居的典型代表。吊脚楼依山傍水，一半悬空、一半着陆，既节省了土地，又适应了潮湿的气候。古城内保存完好的明清建筑有120多栋，古色古香的吊脚楼群与清澈的沱江水相映成趣，构成了一幅美丽的山水画卷。' },
      { name: '程阳八寨', location: '广西柳州', value: 9, detail: '程阳八寨位于广西壮族自治区柳州市三江侗族自治县，是侗族文化的核心保护区。八个侗族村寨沿林溪河分布，保存着完好的侗族建筑群，包括鼓楼、风雨桥、吊脚楼等。其中最著名的程阳永济桥始建于1912年，是世界四大历史名桥之一。寨内的吊脚楼依山而建，错落有致，展现了侗族人民与自然和谐共生的智慧。' },
    ],
  },
  {
    type: 'cave',
    name: '窑洞',
    icon: Sun,
    description: '窑洞是黄土高原地区特有的民居形式，利用黄土直立性强的特点挖掘而成。冬暖夏凉，节能环保，是人与自然和谐共生的典范。',
    features: ['依山挖建', '冬暖夏凉', '节能环保', '因地制宜'],
    regions: ['陕西', '山西', '甘肃', '河南'],
    climate: '温带大陆性气候',
    count: 4,
    examples: [
      { name: '延安窑洞', location: '陕西延安', value: 8, detail: '延安窑洞是黄土高原地区最具代表性的民居形式，充分利用了黄土直立性强的特点。延安的窑洞主要有三种形式：靠崖式窑洞、下沉式窑洞和独立式窑洞。靠崖式窑洞依山横向挖掘，造价低廉，冬暖夏凉；下沉式窑洞在平地挖坑，四壁凿洞，院内挖渗井排水；独立式窑洞则用土坯或砖石发券砌筑。延安革命时期，毛泽东等老一辈革命家曾在杨家岭、枣园等地的窑洞中居住和工作。' },
      { name: '榆林窑洞', location: '陕西榆林', value: 7, detail: '榆林窑洞是陕北地区传统民居的典型代表，历史悠久，可以追溯到新石器时代。榆林地区的窑洞多为靠崖式，一般深7-8米，宽3-4米，高3米左右。窑洞内部呈拱形，顶部为半圆形，这种结构既坚固又节省材料。窑洞的窗户通常朝南，以保证充足的采光。冬季，窑洞内的温度可以保持在10-15℃，而夏季则保持在20℃左右，具有极佳的保温隔热性能。' },
    ],
  },
  {
    type: 'yurt',
    name: '蒙古包',
    icon: Tent,
    description: '蒙古包是蒙古族的传统民居，便于拆装迁移，适应游牧生活。圆形结构，中央设火塘，体现了草原民族的智慧。',
    features: ['可移动', '圆形结构', '适应游牧', '抵御风寒'],
    regions: ['内蒙古', '新疆', '青海'],
    climate: '温带草原气候',
    count: 3,
    examples: [
      { name: '呼伦贝尔蒙古包', location: '内蒙古呼伦贝尔', value: 8, detail: '呼伦贝尔草原是世界四大草原之一，这里的蒙古包是蒙古族传统生活方式的典型代表。传统的蒙古包由木架、毛毡和绳索组成，呈圆形，直径一般为4-6米，高2-3米。蒙古包的门通常朝向南方，以避开寒冷的北风。包顶中央有圆形天窗（陶脑），用于采光和通风，同时也是火塘排烟的通道。呼伦贝尔的蒙古包体现了蒙古族游牧生活的智慧，便于拆装迁移，适应草原的四季变化。' },
      { name: '锡林郭勒蒙古包', location: '内蒙古锡林郭勒', value: 8, detail: '锡林郭勒草原是内蒙古草原的典型代表，这里的蒙古包保留了最传统的建造技艺。蒙古包的木架由哈那（围墙）、乌尼（椽子）和陶脑（天窗）组成，外面覆盖羊毛毡，用绳索固定。蒙古包内部布局讲究，西北为供佛处，东北为男士座位，西南为女士座位，中央为火塘。锡林郭勒的蒙古包不仅是居住场所，更是蒙古族文化的载体，体现了草原民族对自然的敬畏和适应。' },
    ],
  },
];

export default function DwellingsPage() {
  const [expandedType, setExpandedType] = useState<string | null>(null);
  const [selectedExample, setSelectedExample] = useState<{name: string, detail: string} | null>(null);
  const [fullScreenImage, setFullScreenImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen py-8">
      <div className="container">
        {/* Header */}
        <div className="mb-8">
          <h1 className="section-title">中国古民居</h1>
          <p className="section-subtitle">
            探索中国各地特色民居建筑，了解不同地域、气候条件下的建筑智慧
          </p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {dwellingTypes.map((dwelling) => {
            const Icon = dwelling.icon;
            return (
              <div key={dwelling.type} className="stat-card text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-ancient-brown/10 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-ancient-brown" />
                </div>
                <p className="stat-value text-2xl">{dwelling.count}</p>
                <p className="stat-label">{dwelling.name}</p>
              </div>
            );
          })}
        </div>

        {/* Map Section */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-ancient-dark font-serif mb-4">古民居分布地图</h2>
          <Suspense fallback={<LoadingSpinner text="加载地图中..." height="600px" />}>
            <DwellingMap height="600px" />
          </Suspense>
        </div>

        {/* Dwelling Types with Examples */}
        <div className="space-y-6">
          {dwellingTypes.map((dwelling) => {
            const Icon = dwelling.icon;
            const isExpanded = expandedType === dwelling.type;
            
            return (
              <div key={dwelling.type} className="card overflow-hidden">
                {/* Main Content - Clickable Header */}
                <div 
                  className="p-6 cursor-pointer hover:bg-ancient-brown/5 transition-colors"
                  onClick={() => setExpandedType(isExpanded ? null : dwelling.type)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-lg bg-ancient-brown/10 flex items-center justify-center">
                        <Icon className="w-7 h-7 text-ancient-brown" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-ancient-dark font-serif">{dwelling.name}</h2>
                        <p className="text-sm text-ancient-brown/70">{dwelling.climate} · {dwelling.count}处代表</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-ancient-brown/60">查看代表民居</span>
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-ancient-brown" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-ancient-brown" />
                      )}
                    </div>
                  </div>
                  
                  <p className="mt-4 text-ancient-brown/80 leading-relaxed">
                    {dwelling.description}
                  </p>
                  
                  <div className="mt-4 flex flex-wrap gap-2">
                    {dwelling.features.map((feature) => (
                      <span 
                        key={feature}
                        className="px-3 py-1 text-sm rounded-full bg-ancient-brown/10 text-ancient-brown"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Expanded Examples */}
                {isExpanded && (
                  <div className="border-t border-ancient-brown/10 p-6 bg-ancient-brown/5">
                    <h3 className="font-semibold text-ancient-dark mb-4">代表民居</h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {dwelling.examples.map((example) => (
                        <div
                          key={example.name}
                          className="bg-white rounded-lg p-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                          onClick={() => setSelectedExample(example)}
                        >
                          <div className="w-full h-24 bg-gradient-to-br from-ancient-brown/20 to-ancient-gold/20 rounded-lg flex items-center justify-center mb-3 overflow-hidden">
                            {dwellingImages[example.name] ? (
                              <Image
                                src={dwellingImages[example.name]}
                                alt={example.name}
                                width={200}
                                height={96}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <Icon className="w-8 h-8 text-ancient-brown/40" />
                            )}
                          </div>
                          <h4 className="font-bold text-ancient-dark">{example.name}</h4>
                          <p className="text-xs text-ancient-brown/70">{example.location}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Climate Relationship */}
        <div className="mt-12 card p-8">
          <h2 className="text-xl font-bold text-ancient-dark font-serif mb-6">
            民居与地理气候的关系
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-2">湿润地区</h3>
              <p className="text-sm text-blue-700/80">
                江南地区降水丰富，民居多采用坡屋顶、大挑檐设计，便于排水。
                吊脚楼底层架空，适应潮湿环境。
              </p>
            </div>
            
            <div className="p-4 bg-orange-50 rounded-lg">
              <h3 className="font-semibold text-orange-800 mb-2">寒冷地区</h3>
              <p className="text-sm text-orange-700/80">
                北方地区冬季寒冷，四合院封闭性强，墙体厚实，有利于保温。
                窑洞利用黄土保温性能，冬暖夏凉。
              </p>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">多风地区</h3>
              <p className="text-sm text-green-700/80">
                草原地区风力强劲，蒙古包圆形结构减少风阻，毛毡覆盖防风保暖。
                土楼厚实墙体抵御台风侵袭。
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedExample && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-bold text-ancient-dark font-serif">{selectedExample.name}</h3>
                <button
                  onClick={() => setSelectedExample(null)}
                  className="p-1 hover:bg-ancient-brown/10 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-ancient-brown" />
                </button>
              </div>
              
              <div 
                className="w-full h-48 bg-gradient-to-br from-ancient-brown/20 to-ancient-gold/20 rounded-lg flex items-center justify-center mb-4 overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => selectedExample && dwellingImages[selectedExample.name] && setFullScreenImage(dwellingImages[selectedExample.name])}
              >
                {selectedExample && dwellingImages[selectedExample.name] ? (
                  <Image
                    src={dwellingImages[selectedExample.name]}
                    alt={selectedExample.name}
                    width={400}
                    height={192}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Building2 className="w-16 h-16 text-ancient-brown/40" />
                )}
              </div>
              
              <div className="space-y-3">
                <p className="text-sm text-ancient-brown/70">详细说明</p>
                <p className="text-ancient-dark/80 leading-relaxed">
                  {selectedExample.detail || '暂无详细说明'}
                </p>
              </div>
              
              <div className="mt-6 pt-4 border-t border-ancient-brown/10 flex justify-end">
                <button
                  onClick={() => setSelectedExample(null)}
                  className="px-4 py-2 bg-ancient-brown text-white rounded-lg hover:bg-ancient-brown/90 transition-colors"
                >
                  关闭
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full Screen Image Viewer */}
      {fullScreenImage && (
        <div 
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90"
          onClick={() => setFullScreenImage(null)}
        >
          <button
            onClick={() => setFullScreenImage(null)}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-8 h-8 text-white" />
          </button>
          <div className="relative w-full h-full max-w-[90vw] max-h-[90vh] flex items-center justify-center p-4">
            <Image
              src={fullScreenImage}
              alt="全屏查看"
              width={1200}
              height={800}
              className="max-w-full max-h-full object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
