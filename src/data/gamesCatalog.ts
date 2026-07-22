// Pre-built ROM catalog — auto-loaded on first visit
export interface CatalogEntry {
  name: string;
  file: string;
  emoji: string;
  tags: string[];
  rating: number;
  gradient: string;
}

export const GAMES_CATALOG: CatalogEntry[] = [
  // 动作
  { name: '超级马里奥兄弟', file: '超级马里奥兄弟.nes', emoji: '🍄', tags: ['动作', '经典'], rating: 5, gradient: 'linear-gradient(135deg, #88ccff, #4488cc)' },
  { name: '超级马里奥兄弟3', file: '超级马里奥兄弟3.nes', emoji: '🍄', tags: ['动作', '经典'], rating: 5, gradient: 'linear-gradient(135deg, #ff9966, #cc6633)' },
  { name: '超级马里奥兄弟-路易基', file: '超级马里奥兄弟-路易基.nes', emoji: '💚', tags: ['动作'], rating: 4, gradient: 'linear-gradient(135deg, #66cc66, #338833)' },
  { name: '水管工马里奥', file: '水管工马里奥.nes', emoji: '🔧', tags: ['动作'], rating: 4, gradient: 'linear-gradient(135deg, #88aacc, #446688)' },
  { name: '魂斗罗', file: '魂斗罗.nes', emoji: '🔫', tags: ['射击', '经典'], rating: 5, gradient: 'linear-gradient(135deg, #66cc66, #338833)' },
  { name: '超级魂斗罗', file: '超级魂斗罗.nes', emoji: '🔫', tags: ['射击', '经典'], rating: 5, gradient: 'linear-gradient(135deg, #77bb77, #448844)' },
  { name: '超级魂斗罗X', file: '超级魂斗罗X.nes', emoji: '🔫', tags: ['射击'], rating: 4, gradient: 'linear-gradient(135deg, #88aa88, #557755)' },
  { name: '空中魂斗罗', file: '空中魂斗罗.nes', emoji: '✈️', tags: ['射击'], rating: 4, gradient: 'linear-gradient(135deg, #99bbdd, #5577aa)' },
  { name: '坦克大战', file: '坦克大战.nes', emoji: '🎰', tags: ['射击', '经典', '双人'], rating: 5, gradient: 'linear-gradient(135deg, #99aa99, #556655)' },
  { name: '坦克大战1990', file: '坦克大战1990.nes', emoji: '🔫', tags: ['射击', '经典', '双人'], rating: 5, gradient: 'linear-gradient(135deg, #667766, #334433)' },
  { name: '双截龙', file: '双截龙.nes', emoji: '🐉', tags: ['格斗', '双人'], rating: 4, gradient: 'linear-gradient(135deg, #88aacc, #446688)' },
  { name: '双截龙2', file: '双截龙2.nes', emoji: '🐉', tags: ['格斗', '双人'], rating: 5, gradient: 'linear-gradient(135deg, #99bbdd, #5588aa)' },
  { name: '双截龙3', file: '双截龙3.nes', emoji: '🐉', tags: ['格斗', '双人'], rating: 4, gradient: 'linear-gradient(135deg, #aaccee, #6699bb)' },
  { name: '忍者龙剑传2', file: '忍者龙剑传2.nes', emoji: '🥷', tags: ['动作'], rating: 5, gradient: 'linear-gradient(135deg, #aa88cc, #664488)' },
  { name: '忍者龙剑传3', file: '忍者龙剑传3.nes', emoji: '🥷', tags: ['动作'], rating: 4, gradient: 'linear-gradient(135deg, #9977bb, #553377)' },
  { name: '忍者神龟2', file: '忍者神龟2.nes', emoji: '🐢', tags: ['动作', '双人'], rating: 5, gradient: 'linear-gradient(135deg, #66bb66, #339933)' },
  { name: '赤影战士', file: '赤影战士.nes', emoji: '⚔️', tags: ['动作'], rating: 4, gradient: 'linear-gradient(135deg, #cc6666, #993333)' },
  { name: '绿色兵团', file: '绿色兵团.nes', emoji: '🪖', tags: ['射击'], rating: 5, gradient: 'linear-gradient(135deg, #88aa66, #557733)' },
  { name: '希特勒复活', file: '希特勒复活.nes', emoji: '💣', tags: ['动作'], rating: 4, gradient: 'linear-gradient(135deg, #aa8866, #775533)' },
  { name: '蝙蝠侠', file: '蝙蝠侠.nes', emoji: '🦇', tags: ['动作'], rating: 4, gradient: 'linear-gradient(135deg, #444466, #222244)' },
  { name: '恶魔城', file: '恶魔城.nes', emoji: '🏰', tags: ['动作', '经典'], rating: 5, gradient: 'linear-gradient(135deg, #886644, #553322)' },
  { name: '恶魔城2', file: '恶魔城2.nes', emoji: '🏰', tags: ['动作'], rating: 4, gradient: 'linear-gradient(135deg, #997755, #664433)' },
  { name: '成龙踢馆', file: '成龙踢馆.nes', emoji: '🥋', tags: ['格斗'], rating: 4, gradient: 'linear-gradient(135deg, #ccaa66, #997733)' },
  { name: '快打旋风', file: '快打旋风.nes', emoji: '👊', tags: ['格斗'], rating: 4, gradient: 'linear-gradient(135deg, #ff8866, #cc4433)' },
  { name: '三目童子', file: '三目童子.nes', emoji: '👁️', tags: ['动作'], rating: 4, gradient: 'linear-gradient(135deg, #cc8888, #994444)' },
  { name: '激龟快打', file: '激龟快打.nes', emoji: '🐢', tags: ['格斗'], rating: 4, gradient: 'linear-gradient(135deg, #77cc77, #449944)' },
  { name: '超惑星战记', file: '超惑星战记.nes', emoji: '🚀', tags: ['动作', '射击'], rating: 5, gradient: 'linear-gradient(135deg, #6688cc, #334488)' },
  { name: '超越地平线', file: '超越地平线.nes', emoji: '🌅', tags: ['射击'], rating: 5, gradient: 'linear-gradient(135deg, #ffaa66, #cc7733)' },
  { name: '银河战士', file: '银河战士.nes', emoji: '🛸', tags: ['动作', '冒险'], rating: 5, gradient: 'linear-gradient(135deg, #6666aa, #333377)' },
  
  // 平台/冒险
  { name: '冒险岛', file: '冒险岛.nes', emoji: '🏝️', tags: ['冒险'], rating: 4, gradient: 'linear-gradient(135deg, #aabb88, #667744)' },
  { name: '冒险岛2', file: '冒险岛2.nes', emoji: '🏝️', tags: ['冒险'], rating: 4, gradient: 'linear-gradient(135deg, #bbcc99, #778855)' },
  { name: '冒险岛3', file: '冒险岛3.nes', emoji: '🏝️', tags: ['冒险'], rating: 4, gradient: 'linear-gradient(135deg, #ccddaa, #889966)' },
  { name: '松鼠大作战', file: '松鼠大作战.nes', emoji: '🐿️', tags: ['动作', '双人'], rating: 5, gradient: 'linear-gradient(135deg, #ddaa66, #aa7733)' },
  { name: '松鼠大作战2', file: '松鼠大作战2.nes', emoji: '🐿️', tags: ['动作', '双人'], rating: 5, gradient: 'linear-gradient(135deg, #eebb77, #bb8844)' },
  { name: '洛克人', file: '洛克人.nes', emoji: '🤖', tags: ['动作'], rating: 4, gradient: 'linear-gradient(135deg, #4488cc, #225599)' },
  { name: '洛克人2', file: '洛克人2.nes', emoji: '🤖', tags: ['动作', '经典'], rating: 5, gradient: 'linear-gradient(135deg, #5599dd, #3366aa)' },
  { name: '洛克人3', file: '洛克人3.nes', emoji: '🤖', tags: ['动作'], rating: 5, gradient: 'linear-gradient(135deg, #66aaee, #4477bb)' },
  { name: '星之卡比', file: '星之卡比.nes', emoji: '⭐', tags: ['动作', '冒险'], rating: 5, gradient: 'linear-gradient(135deg, #ffaacc, #cc7799)' },
  { name: '米老鼠大冒险', file: '米老鼠大冒险.nes', emoji: '🐭', tags: ['冒险'], rating: 4, gradient: 'linear-gradient(135deg, #ff6666, #cc3333)' },
  { name: '唐老鸭历险记2', file: '唐老鸭历险记2.nes', emoji: '🦆', tags: ['冒险'], rating: 4, gradient: 'linear-gradient(135deg, #6699ff, #3366cc)' },
  { name: '七宝奇谋', file: '七宝奇谋.nes', emoji: '💎', tags: ['冒险'], rating: 4, gradient: 'linear-gradient(135deg, #ccaa44, #997711)' },
  { name: '光之神话', file: '光之神话.nes', emoji: '👼', tags: ['动作', '冒险'], rating: 4, gradient: 'linear-gradient(135deg, #aaccff, #7799cc)' },
  { name: '影子传说', file: '影子传说.nes', emoji: '🌑', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #666688, #333355)' },
  { name: '小红帽', file: '小红帽.nes', emoji: '🧢', tags: ['冒险'], rating: 3, gradient: 'linear-gradient(135deg, #ff6655, #cc3322)' },
  { name: '小美人鱼', file: '小美人鱼.nes', emoji: '🧜', tags: ['冒险'], rating: 3, gradient: 'linear-gradient(135deg, #66cccc, #339999)' },
  { name: '香蕉王子大冒险', file: '香蕉王子大冒险.nes', emoji: '🍌', tags: ['冒险'], rating: 3, gradient: 'linear-gradient(135deg, #ffdd44, #ccaa11)' },
  { name: '梦之勇士', file: '梦之勇士.nes', emoji: '🗡️', tags: ['动作'], rating: 4, gradient: 'linear-gradient(135deg, #88aadd, #5577aa)' },
  { name: '时空小子', file: '时空小子.nes', emoji: '⏰', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #aabb99, #778866)' },
  { name: 'FC原人', file: 'FC原人.nes', emoji: '🦴', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #bbaa77, #887744)' },
  { name: '绿野仙踪', file: '绿野仙踪.nes', emoji: '🌈', tags: ['冒险'], rating: 3, gradient: 'linear-gradient(135deg, #77cc77, #44aa44)' },
  { name: 'JuJu传说', file: 'JuJu传说.nes', emoji: '🎭', tags: ['冒险'], rating: 3, gradient: 'linear-gradient(135deg, #cc88aa, #995577)' },
  { name: '企鹅先生冒险之旅', file: '企鹅先生冒险之旅.nes', emoji: '🐧', tags: ['冒险'], rating: 3, gradient: 'linear-gradient(135deg, #88ccdd, #5599aa)' },
  
  // 射击
  { name: '1942', file: '1942.nes', emoji: '✈️', tags: ['射击'], rating: 4, gradient: 'linear-gradient(135deg, #88aacc, #557799)' },
  { name: '1944', file: '1944.nes', emoji: '✈️', tags: ['射击'], rating: 4, gradient: 'linear-gradient(135deg, #99bbdd, #6688aa)' },
  { name: '沙罗曼蛇', file: '沙罗曼蛇.nes', emoji: '🐍', tags: ['射击'], rating: 4, gradient: 'linear-gradient(135deg, #66aa88, #337755)' },
  { name: '宇宙巡航机', file: '宇宙巡航机.nes', emoji: '🚀', tags: ['射击', '经典'], rating: 5, gradient: 'linear-gradient(135deg, #4466aa, #223377)' },
  { name: '兵蜂', file: '兵蜂.nes', emoji: '🐝', tags: ['射击'], rating: 4, gradient: 'linear-gradient(135deg, #ffcc44, #cc9911)' },
  { name: '小蜜蜂', file: '小蜜蜂.nes', emoji: '🐛', tags: ['射击', '经典'], rating: 4, gradient: 'linear-gradient(135deg, #eedd55, #bbaa22)' },
  { name: '超级铁板阵', file: '超级铁板阵.nes', emoji: '🛡️', tags: ['射击'], rating: 4, gradient: 'linear-gradient(135deg, #8899aa, #556677)' },
  { name: '沙漠之鹰', file: '沙漠之鹰.nes', emoji: '🦅', tags: ['射击'], rating: 3, gradient: 'linear-gradient(135deg, #ddcc88, #aa9955)' },
  { name: '人间兵器', file: '人间兵器.nes', emoji: '💥', tags: ['射击'], rating: 4, gradient: 'linear-gradient(135deg, #cc6644, #993311)' },
  { name: '变形战机Z', file: '变形战机Z.nes', emoji: '🤖', tags: ['射击'], rating: 3, gradient: 'linear-gradient(135deg, #7788aa, #445577)' },
  { name: '火之鸟', file: '火之鸟.nes', emoji: '🔥', tags: ['射击'], rating: 4, gradient: 'linear-gradient(135deg, #ff7744, #cc4411)' },
  { name: '帝国风暴', file: '帝国风暴.nes', emoji: '⚡', tags: ['射击'], rating: 3, gradient: 'linear-gradient(135deg, #aabb88, #778855)' },
  { name: '双鹰', file: '双鹰.nes', emoji: '🦅', tags: ['射击', '双人'], rating: 4, gradient: 'linear-gradient(135deg, #8899bb, #556688)' },
  { name: '超时空要塞', file: '超时空要塞.nes', emoji: '🤖', tags: ['射击'], rating: 4, gradient: 'linear-gradient(135deg, #cc8899, #995566)' },

  // RPG/策略
  { name: '塞尔达传说', file: '塞尔达传说.nes', emoji: '🗡️', tags: ['RPG', '经典'], rating: 5, gradient: 'linear-gradient(135deg, #44aa44, #227722)' },
  { name: '勇者斗恶龙', file: '勇者斗恶龙.nes', emoji: '🐉', tags: ['RPG'], rating: 5, gradient: 'linear-gradient(135deg, #6688bb, #335588)' },
  { name: '最终幻想1', file: '最终幻想1.nes', emoji: '⚔️', tags: ['RPG'], rating: 5, gradient: 'linear-gradient(135deg, #4466cc, #223399)' },
  { name: '最终幻想2', file: '最终幻想2.nes', emoji: '⚔️', tags: ['RPG'], rating: 5, gradient: 'linear-gradient(135deg, #5577dd, #3344aa)' },
  { name: '吞食天地', file: '吞食天地.nes', emoji: '🏯', tags: ['RPG'], rating: 4, gradient: 'linear-gradient(135deg, #cc9966, #996633)' },
  { name: '吞食天地2', file: '吞食天地2.nes', emoji: '🏯', tags: ['RPG', '经典'], rating: 5, gradient: 'linear-gradient(135deg, #ddaa77, #aa7744)' },
  { name: '三国志英杰传', file: '三国志英杰传.nes', emoji: '🏯', tags: ['RPG'], rating: 4, gradient: 'linear-gradient(135deg, #bbaa77, #887744)' },
  { name: '三国群英传', file: '三国群英传.nes', emoji: '🏯', tags: ['RPG'], rating: 4, gradient: 'linear-gradient(135deg, #ccbb88, #998855)' },
  { name: '伊苏', file: '伊苏.nes', emoji: '🗡️', tags: ['RPG'], rating: 4, gradient: 'linear-gradient(135deg, #ee8844, #bb5511)' },
  { name: '剑侠情缘', file: '剑侠情缘.nes', emoji: '⚔️', tags: ['RPG'], rating: 3, gradient: 'linear-gradient(135deg, #aa8866, #775533)' },
  { name: '轩辕剑-天之痕', file: '轩辕剑-天之痕.nes', emoji: '⚔️', tags: ['RPG'], rating: 4, gradient: 'linear-gradient(135deg, #8866aa, #553377)' },
  { name: '东方传说', file: '东方传说.nes', emoji: '📜', tags: ['RPG'], rating: 3, gradient: 'linear-gradient(135deg, #99aa88, #667755)' },
  { name: '楚汉争霸', file: '楚汉争霸.nes', emoji: '⚔️', tags: ['RPG'], rating: 3, gradient: 'linear-gradient(135deg, #aa9977, #776644)' },
  { name: '隋唐演义', file: '隋唐演义.nes', emoji: '📜', tags: ['RPG'], rating: 3, gradient: 'linear-gradient(135deg, #bbaa88, #887755)' },
  { name: '红楼梦', file: '红楼梦.nes', emoji: '🏮', tags: ['RPG'], rating: 3, gradient: 'linear-gradient(135deg, #cc6666, #993333)' },
  { name: '杨家将', file: '杨家将.nes', emoji: '🏹', tags: ['RPG'], rating: 3, gradient: 'linear-gradient(135deg, #ccaa88, #997755)' },
  { name: '镜花缘', file: '镜花缘.nes', emoji: '🪞', tags: ['RPG'], rating: 3, gradient: 'linear-gradient(135deg, #aabbcc, #778899)' },
  { name: '魔塔', file: '魔塔.nes', emoji: '🗼', tags: ['RPG', '益智'], rating: 4, gradient: 'linear-gradient(135deg, #9966cc, #663399)' },

  // 热血系列
  { name: '热血物语', file: '热血物语.nes', emoji: '🔥', tags: ['格斗', '经典'], rating: 5, gradient: 'linear-gradient(135deg, #ff6644, #cc3311)' },
  { name: '热血硬派', file: '热血硬派.nes', emoji: '🔥', tags: ['格斗'], rating: 4, gradient: 'linear-gradient(135deg, #ee5533, #bb2200)' },
  { name: '热血足球', file: '热血足球.nes', emoji: '⚽', tags: ['体育', '双人'], rating: 5, gradient: 'linear-gradient(135deg, #ccaa66, #997733)' },
  { name: '热血篮球', file: '热血篮球.nes', emoji: '🏀', tags: ['体育', '双人'], rating: 4, gradient: 'linear-gradient(135deg, #ee8833, #bb5500)' },
  { name: '热血躲避球', file: '热血躲避球.nes', emoji: '🏐', tags: ['体育', '双人'], rating: 4, gradient: 'linear-gradient(135deg, #dd7722, #aa4400)' },
  { name: '热血进行曲', file: '热血进行曲.nes', emoji: '🏃', tags: ['体育'], rating: 4, gradient: 'linear-gradient(135deg, #cc6611, #993300)' },

  // 格斗
  { name: '龙珠英雄', file: '龙珠英雄.nes', emoji: '🐉', tags: ['格斗'], rating: 4, gradient: 'linear-gradient(135deg, #ffaa33, #cc7700)' },
  { name: 'SD英雄总决战', file: 'SD英雄总决战.nes', emoji: '⚔️', tags: ['格斗'], rating: 3, gradient: 'linear-gradient(135deg, #88aacc, #557799)' },
  { name: '筋肉人', file: '筋肉人.nes', emoji: '💪', tags: ['格斗'], rating: 3, gradient: 'linear-gradient(135deg, #ee9966, #bb6633)' },
  { name: '街头格斗小子', file: '街头格斗小子.nes', emoji: '👊', tags: ['格斗'], rating: 3, gradient: 'linear-gradient(135deg, #aa7755, #774422)' },
  { name: '武士魂', file: '武士魂.nes', emoji: '⚔️', tags: ['格斗'], rating: 4, gradient: 'linear-gradient(135deg, #cc4444, #991111)' },

  // 休闲/益智
  { name: '俄罗斯方块', file: '俄罗斯方块.nes', emoji: '🧊', tags: ['益智', '经典'], rating: 5, gradient: 'linear-gradient(135deg, #44aacc, #227799)' },
  { name: '泡泡龙', file: '泡泡龙.nes', emoji: '🫧', tags: ['益智', '双人'], rating: 4, gradient: 'linear-gradient(135deg, #66ccaa, #339977)' },
  { name: '炸弹人', file: '炸弹人.nes', emoji: '💣', tags: ['益智', '经典'], rating: 5, gradient: 'linear-gradient(135deg, #ffcc66, #cc9933)' },
  { name: '吃豆人', file: '吃豆人.nes', emoji: '🟡', tags: ['益智', '经典'], rating: 4, gradient: 'linear-gradient(135deg, #ffdd44, #ccaa11)' },
  { name: '淘金者', file: '淘金者.nes', emoji: '⛏️', tags: ['益智'], rating: 4, gradient: 'linear-gradient(135deg, #ddcc66, #aa9933)' },
  { name: '推箱子', file: '推箱子.nes', emoji: '📦', tags: ['益智'], rating: 3, gradient: 'linear-gradient(135deg, #bbaa88, #887755)' },
  { name: '贪吃蛇', file: '贪吃蛇.nes', emoji: '🐍', tags: ['益智'], rating: 3, gradient: 'linear-gradient(135deg, #66aa66, #339933)' },
  { name: '打砖块', file: '打砖块.nes', emoji: '🧱', tags: ['益智'], rating: 3, gradient: 'linear-gradient(135deg, #cc8855, #994422)' },
  { name: '玛莉医生', file: '玛莉医生.nes', emoji: '💊', tags: ['益智'], rating: 4, gradient: 'linear-gradient(135deg, #ff6666, #cc3333)' },
  
  // 经典休闲
  { name: '大金刚', file: '大金刚.nes', emoji: '🦍', tags: ['动作', '经典'], rating: 4, gradient: 'linear-gradient(135deg, #aa6644, #773311)' },
  { name: '大力水手', file: '大力水手.nes', emoji: '💪', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #4488aa, #225577)' },
  { name: '敲冰块', file: '敲冰块.nes', emoji: '🧊', tags: ['动作', '双人'], rating: 4, gradient: 'linear-gradient(135deg, #88ccee, #5599bb)' },
  { name: '气球大战', file: '气球大战.nes', emoji: '🎈', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #ff8888, #cc5555)' },
  { name: '马戏团', file: '马戏团.nes', emoji: '🎪', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #ff9988, #cc6655)' },
  { name: '功夫', file: '功夫.nes', emoji: '🥋', tags: ['格斗'], rating: 3, gradient: 'linear-gradient(135deg, #ddbb88, #aa8855)' },
  { name: '雪人兄弟', file: '雪人兄弟.nes', emoji: '⛄', tags: ['动作', '双人'], rating: 5, gradient: 'linear-gradient(135deg, #aaddff, #77aacc)' },
  { name: '弹珠台', file: '弹珠台.nes', emoji: '🎱', tags: ['休闲'], rating: 3, gradient: 'linear-gradient(135deg, #888888, #555555)' },
  { name: '网球', file: '网球.nes', emoji: '🎾', tags: ['体育'], rating: 3, gradient: 'linear-gradient(135deg, #88cc44, #559911)' },
  { name: '越野摩托', file: '越野摩托.nes', emoji: '🏍️', tags: ['体育'], rating: 4, gradient: 'linear-gradient(135deg, #ddaa55, #aa7722)' },
  { name: 'F1赛车', file: 'F1赛车.nes', emoji: '🏎️', tags: ['体育'], rating: 3, gradient: 'linear-gradient(135deg, #cc3333, #990000)' },
  { name: '公路赛车', file: '公路赛车.nes', emoji: '🚗', tags: ['体育'], rating: 3, gradient: 'linear-gradient(135deg, #6688aa, #335577)' },
  { name: '原始人', file: '原始人.nes', emoji: '🦴', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #ccaa77, #997744)' },
  
  // 动漫/卡通
  { name: '哆啦A梦', file: '哆啦A梦.nes', emoji: '🤖', tags: ['冒险'], rating: 4, gradient: 'linear-gradient(135deg, #4488ee, #2255bb)' },
  { name: '机器猫', file: '机器猫.nes', emoji: '🐱', tags: ['冒险'], rating: 3, gradient: 'linear-gradient(135deg, #5599ff, #2266cc)' },
  { name: '猫和老鼠', file: '猫和老鼠.nes', emoji: '🐱', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #bbaa66, #887733)' },
  { name: '加菲猫', file: '加菲猫.nes', emoji: '🐈', tags: ['冒险'], rating: 3, gradient: 'linear-gradient(135deg, #ff8833, #cc5500)' },
  { name: '汤姆历险记', file: '汤姆历险记.nes', emoji: '📖', tags: ['冒险'], rating: 3, gradient: 'linear-gradient(135deg, #88aa66, #557733)' },
  { name: '神探柯南', file: '神探柯南.nes', emoji: '🔍', tags: ['冒险'], rating: 3, gradient: 'linear-gradient(135deg, #4466aa, #223377)' },
  { name: '皮卡丘', file: '皮卡丘.nes', emoji: '⚡', tags: ['冒险'], rating: 4, gradient: 'linear-gradient(135deg, #ffdd44, #ccaa11)' },
  { name: '口袋妖怪', file: '口袋妖怪.nes', emoji: '🎮', tags: ['RPG'], rating: 4, gradient: 'linear-gradient(135deg, #ff4444, #cc1111)' },
  { name: '口袋怪兽-水晶', file: '口袋怪兽-水晶.nes', emoji: '💎', tags: ['RPG'], rating: 4, gradient: 'linear-gradient(135deg, #66ccee, #3399bb)' },
  { name: '口袋怪兽-钻石', file: '口袋怪兽-钻石.nes', emoji: '💎', tags: ['RPG'], rating: 4, gradient: 'linear-gradient(135deg, #aabbdd, #7788aa)' },
  { name: '耀西的蛋', file: '耀西的蛋.nes', emoji: '🥚', tags: ['益智'], rating: 4, gradient: 'linear-gradient(135deg, #77cc77, #44aa44)' },
  { name: '狮王传奇', file: '狮王传奇.nes', emoji: '🦁', tags: ['冒险'], rating: 3, gradient: 'linear-gradient(135deg, #ddaa44, #aa7711)' },
  { name: '愤怒的小鸟', file: '愤怒的小鸟.nes', emoji: '🐦', tags: ['休闲'], rating: 3, gradient: 'linear-gradient(135deg, #66cc33, #339900)' },
  
  // 其他
  { name: '合金装备', file: '合金装备.nes', emoji: '🎖️', tags: ['动作'], rating: 4, gradient: 'linear-gradient(135deg, #667755, #334422)' },
  { name: '古墓丽影', file: '古墓丽影.nes', emoji: '🏛️', tags: ['冒险'], rating: 3, gradient: 'linear-gradient(135deg, #887766, #554433)' },

  // ===== 新增游戏 =====
  // 动作
  { name: '赤色要塞', file: '赤色要塞.nes', emoji: '🚐', tags: ['射击', '经典', '双人'], rating: 5, gradient: 'linear-gradient(135deg, #cc4444, #882222)' },
  { name: '忍者龙剑传', file: '忍者龙剑传.nes', emoji: '🥷', tags: ['动作', '经典'], rating: 5, gradient: 'linear-gradient(135deg, #5566aa, #223366)' },
  { name: '恶魔城3', file: '恶魔城3.nes', emoji: '🏰', tags: ['动作', '经典'], rating: 5, gradient: 'linear-gradient(135deg, #774488, #441166)' },
  { name: '洛克人4', file: '洛克人4.nes', emoji: '🤖', tags: ['动作'], rating: 5, gradient: 'linear-gradient(135deg, #4488cc, #225588)' },
  { name: '洛克人5', file: '洛克人5.nes', emoji: '🤖', tags: ['动作'], rating: 4, gradient: 'linear-gradient(135deg, #55aadd, #336699)' },
  { name: '洛克人6', file: '洛克人6.nes', emoji: '🤖', tags: ['动作'], rating: 4, gradient: 'linear-gradient(135deg, #6699bb, #447799)' },
  { name: '功夫兔', file: '功夫兔.nes', emoji: '🐰', tags: ['动作'], rating: 5, gradient: 'linear-gradient(135deg, #44aa44, #227722)' },
  { name: '忍者蛙', file: '忍者蛙.nes', emoji: '🐸', tags: ['动作', '经典'], rating: 5, gradient: 'linear-gradient(135deg, #55bb55, #338833)' },
  { name: '怒之铁拳', file: '怒之铁拳.nes', emoji: '👊', tags: ['动作'], rating: 4, gradient: 'linear-gradient(135deg, #aa5533, #773311)' },
  { name: '脱狱', file: '脱狱.nes', emoji: '🔓', tags: ['动作', '双人'], rating: 4, gradient: 'linear-gradient(135deg, #888888, #555555)' },
  { name: '兔宝宝大冒险', file: '兔宝宝大冒险.nes', emoji: '🐇', tags: ['动作'], rating: 4, gradient: 'linear-gradient(135deg, #6699ee, #3366aa)' },

  // 平台
  { name: '马里奥兄弟2', file: '马里奥兄弟2.nes', emoji: '🍄', tags: ['动作', '经典'], rating: 5, gradient: 'linear-gradient(135deg, #ee6644, #bb3322)' },
  { name: '彩虹岛', file: '彩虹岛.nes', emoji: '🌈', tags: ['平台'], rating: 4, gradient: 'linear-gradient(135deg, #ff6699, #cc3366)' },

  // 射击
  { name: '沙罗曼蛇2', file: '沙罗曼蛇2.nes', emoji: '🚀', tags: ['射击'], rating: 5, gradient: 'linear-gradient(135deg, #5577bb, #334488)' },
  { name: '银河战士2', file: '银河战士2.nes', emoji: '🛸', tags: ['冒险'], rating: 5, gradient: 'linear-gradient(135deg, #446688, #223355)' },

  // 格斗/运动
  { name: '热血格斗传说', file: '热血格斗传说.nes', emoji: '🔥', tags: ['格斗', '双人'], rating: 5, gradient: 'linear-gradient(135deg, #ee5533, #bb2211)' },

  // 竞速
  { name: '越野摩托车', file: '越野摩托车.nes', emoji: '🏍️', tags: ['竞速', '经典'], rating: 4, gradient: 'linear-gradient(135deg, #cc8844, #996622)' },

  // 格斗移植经典
  { name: '街霸3', file: '街霸3.nes', emoji: '👊', tags: ['格斗'], rating: 4, gradient: 'linear-gradient(135deg, #dd5533, #aa2211)' },
  { name: '街霸6-12人', file: '街霸6-12人.nes', emoji: '🥊', tags: ['格斗'], rating: 4, gradient: 'linear-gradient(135deg, #ee6644, #bb3322)' },
  { name: '铁拳2', file: '铁拳2.nes', emoji: '🥋', tags: ['格斗'], rating: 3, gradient: 'linear-gradient(135deg, #8866aa, #553377)' },
  { name: '饿狼传说2', file: '饿狼传说2.nes', emoji: '🐺', tags: ['格斗'], rating: 4, gradient: 'linear-gradient(135deg, #cc7733, #994411)' },
  { name: '真人快打3', file: '真人快打3.nes', emoji: '💀', tags: ['格斗'], rating: 3, gradient: 'linear-gradient(135deg, #993333, #661111)' },
  { name: '忍者神龟格斗', file: '忍者神龟格斗.nes', emoji: '🐢', tags: ['格斗'], rating: 4, gradient: 'linear-gradient(135deg, #44aa66, #228844)' },

  // ===== babyshen/xiaobawang 新增 =====
  // 射击
  { name: '1943', file: '1943.nes', emoji: '✈️', tags: ['射击'], rating: 4, gradient: 'linear-gradient(135deg, #556688, #334466)' },
  { name: '加纳战机', file: '加纳战机.nes', emoji: '🛩️', tags: ['射击'], rating: 3, gradient: 'linear-gradient(135deg, #667788, #445566)' },
  { name: '究极虎', file: '究极虎.nes', emoji: '🐯', tags: ['射击'], rating: 4, gradient: 'linear-gradient(135deg, #cc8833, #995511)' },
  { name: '外星战将', file: '外星战将.nes', emoji: '👽', tags: ['射击'], rating: 3, gradient: 'linear-gradient(135deg, #339966, #117744)' },

  // 动作/冒险
  { name: '冒险岛4', file: '冒险岛4.nes', emoji: '🏝️', tags: ['动作', '经典'], rating: 5, gradient: 'linear-gradient(135deg, #44bb44, #228822)' },
  { name: '忍者神龟3', file: '忍者神龟3.nes', emoji: '🐢', tags: ['动作', '双人'], rating: 5, gradient: 'linear-gradient(135deg, #55aa77, #338855)' },
  { name: '唐老鸭梦冒险', file: '唐老鸭梦冒险.nes', emoji: '🦆', tags: ['动作'], rating: 4, gradient: 'linear-gradient(135deg, #4488cc, #2266aa)' },
  { name: '唐老鸭梦冒险2', file: '唐老鸭梦冒险2.nes', emoji: '🦆', tags: ['动作'], rating: 4, gradient: 'linear-gradient(135deg, #5599dd, #3377bb)' },
  { name: '怪鸭历险', file: '怪鸭历险.nes', emoji: '🦆', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #7755aa, #553388)' },
  { name: '菲力猫', file: '菲力猫.nes', emoji: '🐱', tags: ['动作'], rating: 4, gradient: 'linear-gradient(135deg, #222222, #555555)' },
  { name: '快乐猫', file: '快乐猫.nes', emoji: '😺', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #ff9944, #cc6622)' },
  { name: '顽皮狗', file: '顽皮狗.nes', emoji: '🐕', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #aa7744, #775522)' },
  { name: '鳄鱼先生', file: '鳄鱼先生.nes', emoji: '🐊', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #448844, #226622)' },
  { name: '充气狗', file: '充气狗.nes', emoji: '🎈', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #ee7766, #cc4433)' },
  { name: '成龙之龙', file: '成龙之龙.nes', emoji: '🐉', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #bb6633, #884411)' },
  { name: '中华大仙', file: '中华大仙.nes', emoji: '🧙', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #aa4455, #882233)' },
  { name: '三只小猪', file: '三只小猪.nes', emoji: '🐷', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #ff8899, #cc5566)' },
  { name: '嘉蒂外传', file: '嘉蒂外传.nes', emoji: '⚔️', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #8877aa, #665588)' },
  { name: '特救指令', file: '特救指令.nes', emoji: '🚨', tags: ['动作'], rating: 4, gradient: 'linear-gradient(135deg, #cc5544, #993322)' },
  { name: '未来战士', file: '未来战士.nes', emoji: '🤖', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #778899, #556677)' },
  { name: '魔鬼总动员', file: '魔鬼总动员.nes', emoji: '😈', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #994444, #772222)' },
  { name: '鸟人战队', file: '鸟人战队.nes', emoji: '🦅', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #dd4455, #bb2233)' },
  { name: '王子外传', file: '王子外传.nes', emoji: '🤴', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #9966bb, #774499)' },
  { name: '最终任务', file: '最终任务.nes', emoji: '🎯', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #667755, #445533)' },
  { name: '古巴英雄', file: '古巴英雄.nes', emoji: '🌴', tags: ['动作'], rating: 3, gradient: 'linear-gradient(135deg, #558844, #336622)' },
  { name: '脱狱2', file: '脱狱2.nes', emoji: '🔓', tags: ['动作', '双人'], rating: 4, gradient: 'linear-gradient(135deg, #999999, #666666)' },
  { name: '中东战争', file: '中东战争.nes', emoji: '⚔️', tags: ['射击'], rating: 3, gradient: 'linear-gradient(135deg, #bbaa66, #887744)' },
  { name: '荒野大镖客', file: '荒野大镖客.nes', emoji: '🤠', tags: ['射击'], rating: 3, gradient: 'linear-gradient(135deg, #aa8855, #886633)' },

  // 平台/益智
  { name: '企鹅梦物语', file: '企鹅梦物语.nes', emoji: '🐧', tags: ['平台'], rating: 4, gradient: 'linear-gradient(135deg, #66aadd, #4488bb)' },
  { name: '南京企鹅', file: '南京企鹅.nes', emoji: '🐧', tags: ['平台'], rating: 3, gradient: 'linear-gradient(135deg, #77bbee, #5599cc)' },
  { name: '拆屋工', file: '拆屋工.nes', emoji: '🔨', tags: ['平台'], rating: 3, gradient: 'linear-gradient(135deg, #bb8855, #996633)' },
  { name: '地底探险', file: '地底探险.nes', emoji: '⛏️', tags: ['平台'], rating: 3, gradient: 'linear-gradient(135deg, #886644, #664422)' },
  { name: '柯拉米世界2', file: '柯拉米世界2.nes', emoji: '🌍', tags: ['平台'], rating: 3, gradient: 'linear-gradient(135deg, #5588aa, #336688)' },

  // 格斗
  { name: '超级格斗8合1', file: '超级格斗8合1.nes', emoji: '🥊', tags: ['格斗'], rating: 3, gradient: 'linear-gradient(135deg, #dd3344, #aa1122)' },
  { name: '激龟快打中文版', file: '激龟快打(忍者神龟格斗版)(中文).nes', emoji: '🐢', tags: ['格斗'], rating: 4, gradient: 'linear-gradient(135deg, #55bb77, #339955)' },
  { name: '踢王', file: '踢王.nes', emoji: '🦶', tags: ['格斗'], rating: 3, gradient: 'linear-gradient(135deg, #cc7744, #aa5522)' },

  // 运动/热血系列
  { name: '热血足球3', file: '热血足球3.nes', emoji: '⚽', tags: ['运动', '双人'], rating: 4, gradient: 'linear-gradient(135deg, #44aa44, #228822)' },

  // 竞速
  { name: '摩托车大赛', file: '摩托车大赛.nes', emoji: '🏍️', tags: ['竞速'], rating: 3, gradient: 'linear-gradient(135deg, #dd7744, #bb5522)' },
  { name: '越野机车', file: '越野机车.nes', emoji: '🏁', tags: ['竞速'], rating: 3, gradient: 'linear-gradient(135deg, #cc9944, #aa7722)' },
  { name: '火箭车', file: '火箭车.nes', emoji: '🚗', tags: ['竞速'], rating: 3, gradient: 'linear-gradient(135deg, #ee5544, #cc3322)' },

  // 益智/休闲
  { name: '中国象棋', file: '中国象棋.nes', emoji: '♟️', tags: ['益智'], rating: 3, gradient: 'linear-gradient(135deg, #aa6633, #884411)' },
  { name: '桌球', file: '桌球.nes', emoji: '🎱', tags: ['运动'], rating: 3, gradient: 'linear-gradient(135deg, #226644, #114422)' },
  { name: 'AV麻将', file: 'AV麻将.nes', emoji: '🀄', tags: ['益智'], rating: 2, gradient: 'linear-gradient(135deg, #cc6688, #aa4466)' },

  // RPG
  { name: '西游记', file: '西游记.nes', emoji: '🐵', tags: ['RPG'], rating: 4, gradient: 'linear-gradient(135deg, #dd9933, #bb7711)' },

  // 忍者龙剑传1（另一版本）
  { name: '忍者龙剑传1', file: '忍者龙剑传1.nes', emoji: '🥷', tags: ['动作', '经典'], rating: 5, gradient: 'linear-gradient(135deg, #4455aa, #223388)' },
];
