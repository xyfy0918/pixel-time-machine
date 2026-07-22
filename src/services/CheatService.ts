// Cheat service: Game Genie (ROM patches) + RAM patches (per-frame memory writes)
// Adapted for Nostalgist.js / RetroArch FCEUmm WASM core

import type { Nostalgist } from 'nostalgist';

interface Cheat {
  code: string;
  label: string;
  enabled: boolean;
  type: 'genie' | 'ram';
  ramAddress?: number;
  ramValue?: number;
}

interface PresetCheat {
  code: string;
  label: string;
  type?: 'genie' | 'ram';
  ramAddress?: number;
  ramValue?: number;
}

interface GamePresets {
  [gameName: string]: PresetCheat[];
}

// Sources:
// - Contra RAM: datacrystal.tcrf.net/wiki/Contra_(NES)/RAM_map (0x32=P1 lives, 0x33=P2 lives)
// - Mario RAM: datacrystal.tcrf.net/wiki/Super_Mario_Bros./RAM_map (0x075A=lives)
// - Battle City RAM: datacrystal.tcrf.net/wiki/Battle_City/RAM_map (0x0051=lives, 0x0089=shield)
// - Game Genie codes: github.com/libretro/libretro-database/tree/master/cht/
const PRESET_CHEATS: GamePresets = {
  // ========================================
  // 数据来源: libretro/libretro-database 官方 .cht 文件
  // RAM 码优先（每帧写内存，100%生效），GG 码备选
  // ========================================

  // ===== 魂斗罗 (Contra) =====
  '魂斗罗': [
    { code: 'RAM:0032=09', label: '无限命 P1', type: 'ram', ramAddress: 0x0032, ramValue: 9 },
    { code: 'RAM:0033=09', label: '无限命 P2', type: 'ram', ramAddress: 0x0033, ramValue: 9 },
    { code: 'RAM:00AE=4D', label: '无敌 P1(闪烁)', type: 'ram', ramAddress: 0x00AE, ramValue: 0x4D },
    { code: 'RAM:00AF=4D', label: '无敌 P2(闪烁)', type: 'ram', ramAddress: 0x00AF, ramValue: 0x4D },
    { code: 'RAM:00B0=FE', label: '星星无敌 P1', type: 'ram', ramAddress: 0x00B0, ramValue: 0xFE },
    { code: 'RAM:00AA=16', label: '快速射击武器', type: 'ram', ramAddress: 0x00AA, ramValue: 0x16 },
  ],
  'Contra': [
    { code: 'RAM:0032=09', label: 'Infinite Lives P1', type: 'ram', ramAddress: 0x0032, ramValue: 9 },
    { code: 'RAM:0033=09', label: 'Infinite Lives P2', type: 'ram', ramAddress: 0x0033, ramValue: 9 },
    { code: 'RAM:00AE=4D', label: 'Invincible P1', type: 'ram', ramAddress: 0x00AE, ramValue: 0x4D },
  ],

  // ===== 超级魂斗罗 (Super C) =====
  '超级魂斗罗': [
    { code: 'RAM:0053=03', label: '无限命 P1', type: 'ram', ramAddress: 0x0053, ramValue: 3 },
    { code: 'RAM:0054=05', label: '无限命 P2', type: 'ram', ramAddress: 0x0054, ramValue: 5 },
    { code: 'RAM:00C4=04', label: '无敌 P1', type: 'ram', ramAddress: 0x00C4, ramValue: 4 },
    { code: 'RAM:00C5=04', label: '无敌 P2', type: 'ram', ramAddress: 0x00C5, ramValue: 4 },
    { code: 'RAM:00D4=55', label: '无敌 P1(替代)', type: 'ram', ramAddress: 0x00D4, ramValue: 0x55 },
    { code: 'RAM:00B8=80', label: '快速射击 P1', type: 'ram', ramAddress: 0x00B8, ramValue: 0x80 },
  ],
  'Super C': [
    { code: 'RAM:0053=03', label: 'Infinite Lives P1', type: 'ram', ramAddress: 0x0053, ramValue: 3 },
    { code: 'RAM:0054=05', label: 'Infinite Lives P2', type: 'ram', ramAddress: 0x0054, ramValue: 5 },
    { code: 'RAM:00C4=04', label: 'Invincible P1', type: 'ram', ramAddress: 0x00C4, ramValue: 4 },
  ],

  // ===== 超级马里奥兄弟 (Super Mario Bros.) =====
  '超级马里奥兄弟': [
    { code: 'RAM:075A=09', label: '无限命', type: 'ram', ramAddress: 0x075A, ramValue: 9 },
    { code: 'RAM:079E=07', label: '完全无敌(星星)', type: 'ram', ramAddress: 0x079E, ramValue: 0x07 },
    { code: 'RAM:0756=02', label: '永远火焰花', type: 'ram', ramAddress: 0x0756, ramValue: 0x02 },
    { code: 'RAM:07FA=09', label: '无限时间', type: 'ram', ramAddress: 0x07FA, ramValue: 9 },
    { code: 'RAM:079F=01', label: '上帝模式(怎样都不死)', type: 'ram', ramAddress: 0x079F, ramValue: 1 },
  ],
  'Super Mario Bros': [
    { code: 'RAM:075A=09', label: 'Infinite Lives', type: 'ram', ramAddress: 0x075A, ramValue: 9 },
    { code: 'RAM:079E=07', label: 'Invincible', type: 'ram', ramAddress: 0x079E, ramValue: 0x07 },
  ],

  // ===== 超级马里奥兄弟3 (Super Mario Bros. 3) =====
  '超级马里奥兄弟3': [
    { code: 'RAM:0736=63', label: '99条命', type: 'ram', ramAddress: 0x0736, ramValue: 0x63 },
    { code: 'RAM:0553=80', label: '永远星星无敌', type: 'ram', ramAddress: 0x0553, ramValue: 0x80 },
    { code: 'RAM:0552=01', label: '碰不到(穿越敌人)', type: 'ram', ramAddress: 0x0552, ramValue: 1 },
    { code: 'RAM:03DD=7F', label: '飞行槽满(随时起飞)', type: 'ram', ramAddress: 0x03DD, ramValue: 0x7F },
    { code: 'RAM:00ED=04', label: '浣熊装', type: 'ram', ramAddress: 0x00ED, ramValue: 4 },
    { code: 'RAM:00F1=00', label: '上帝模式(怎样都不死)', type: 'ram', ramAddress: 0x00F1, ramValue: 0 },
  ],
  'Super Mario Bros 3': [
    { code: 'RAM:0736=63', label: '99 Lives', type: 'ram', ramAddress: 0x0736, ramValue: 0x63 },
    { code: 'RAM:0553=80', label: 'Star Power', type: 'ram', ramAddress: 0x0553, ramValue: 0x80 },
  ],

  // ===== 坦克大战 (Battle City) =====
  '坦克大战': [
    { code: 'RAM:0051=02', label: '无限命', type: 'ram', ramAddress: 0x0051, ramValue: 2 },
    { code: 'RAM:0089=02', label: '永久护盾(无敌)', type: 'ram', ramAddress: 0x0089, ramValue: 0x02 },
    { code: 'RAM:0080=00', label: '立即过关', type: 'ram', ramAddress: 0x0080, ramValue: 0 },
  ],
  'Battle City': [
    { code: 'RAM:0051=02', label: 'Infinite Lives', type: 'ram', ramAddress: 0x0051, ramValue: 2 },
    { code: 'RAM:0089=02', label: 'Permanent Shield', type: 'ram', ramAddress: 0x0089, ramValue: 0x02 },
  ],

  // ===== 坦克大战1990 =====
  '坦克大战1990': [
    { code: 'RAM:0051=09', label: '无限命', type: 'ram', ramAddress: 0x0051, ramValue: 9 },
    { code: 'RAM:0089=02', label: '永久护盾', type: 'ram', ramAddress: 0x0089, ramValue: 0x02 },
  ],

  // ===== 绿色兵团 (Rush'n Attack) =====
  '绿色兵团': [
    { code: 'RAM:0022=09', label: '无限命 P1', type: 'ram', ramAddress: 0x0022, ramValue: 9 },
    { code: 'RAM:0023=05', label: '无限命 P2', type: 'ram', ramAddress: 0x0023, ramValue: 5 },
    { code: 'RAM:050C=FA', label: '无敌 P1', type: 'ram', ramAddress: 0x050C, ramValue: 0xFA },
    { code: 'RAM:052C=FA', label: '无敌 P2', type: 'ram', ramAddress: 0x052C, ramValue: 0xFA },
    { code: 'RAM:051C=03', label: '无限武器 P1', type: 'ram', ramAddress: 0x051C, ramValue: 0x03 },
    { code: 'RAM:053C=03', label: '无限武器 P2', type: 'ram', ramAddress: 0x053C, ramValue: 0x03 },
  ],

  // ===== 赤色要塞 (Jackal) =====
  '赤色要塞': [
    { code: 'RAM:0031=09', label: '无限命 P1', type: 'ram', ramAddress: 0x0031, ramValue: 9 },
    { code: 'RAM:0032=05', label: '无限命 P2', type: 'ram', ramAddress: 0x0032, ramValue: 5 },
    { code: 'RAM:0052=8D', label: '无敌 P1', type: 'ram', ramAddress: 0x0052, ramValue: 0x8D },
    { code: 'RAM:0053=8D', label: '无敌 P2', type: 'ram', ramAddress: 0x0053, ramValue: 0x8D },
    { code: 'RAM:0530=01', label: '不死 P1', type: 'ram', ramAddress: 0x0530, ramValue: 1 },
    { code: 'RAM:0531=01', label: '不死 P2', type: 'ram', ramAddress: 0x0531, ramValue: 1 },
  ],

  // ===== 蝙蝠侠 (Batman) =====
  '蝙蝠侠': [
    { code: 'RAM:00B7=08', label: '满血', type: 'ram', ramAddress: 0x00B7, ramValue: 0x08 },
    { code: 'RAM:00CC=A4', label: '完全无敌', type: 'ram', ramAddress: 0x00CC, ramValue: 0xA4 },
    { code: 'RAM:00B8=63', label: '三种武器弹药满', type: 'ram', ramAddress: 0x00B8, ramValue: 0x63 },
    { code: 'RAM:00A6=55', label: '超级枪', type: 'ram', ramAddress: 0x00A6, ramValue: 0x55 },
  ],

  // ===== 恶魔城 (Castlevania) =====
  '恶魔城': [
    { code: 'RAM:0045=3D', label: '无限血量', type: 'ram', ramAddress: 0x0045, ramValue: 0x3D },
    { code: 'RAM:002A=05', label: '无限命', type: 'ram', ramAddress: 0x002A, ramValue: 5 },
    { code: 'RAM:0071=63', label: '99红心', type: 'ram', ramAddress: 0x0071, ramValue: 0x63 },
    { code: 'RAM:005B=02', label: '无敌', type: 'ram', ramAddress: 0x005B, ramValue: 0x02 },
    { code: 'RAM:0042=32', label: '无限时间', type: 'ram', ramAddress: 0x0042, ramValue: 0x32 },
    { code: 'RAM:0070=02', label: '最强鞭子', type: 'ram', ramAddress: 0x0070, ramValue: 0x02 },
    { code: 'RAM:01A9=00', label: '一击秒Boss', type: 'ram', ramAddress: 0x01A9, ramValue: 0 },
  ],

  // ===== 恶魔城2 (Castlevania II) =====
  '恶魔城2': [
    { code: 'RAM:0080=50', label: '无限血量', type: 'ram', ramAddress: 0x0080, ramValue: 0x50 },
    { code: 'RAM:0031=03', label: '无限命', type: 'ram', ramAddress: 0x0031, ramValue: 3 },
    { code: 'RAM:0048=F0', label: '无限红心', type: 'ram', ramAddress: 0x0048, ramValue: 0xF0 },
    { code: 'RAM:04F8=02', label: '无敌', type: 'ram', ramAddress: 0x04F8, ramValue: 0x02 },
    { code: 'RAM:0434=04', label: '火焰鞭', type: 'ram', ramAddress: 0x0434, ramValue: 0x04 },
    { code: 'RAM:004C=99', label: '无限月桂叶', type: 'ram', ramAddress: 0x004C, ramValue: 0x99 },
    { code: 'RAM:004D=08', label: '无限大蒜', type: 'ram', ramAddress: 0x004D, ramValue: 8 },
  ],

  // ===== 恶魔城3 (Castlevania III) =====
  '恶魔城3': [
    { code: 'RAM:003C=40', label: '无限血量', type: 'ram', ramAddress: 0x003C, ramValue: 0x40 },
    { code: 'RAM:0035=99', label: '无限命', type: 'ram', ramAddress: 0x0035, ramValue: 0x99 },
    { code: 'RAM:0084=99', label: '无限红心', type: 'ram', ramAddress: 0x0084, ramValue: 0x99 },
    { code: 'RAM:0080=02', label: '无敌', type: 'ram', ramAddress: 0x0080, ramValue: 0x02 },
    { code: 'RAM:008E=02', label: '最强鞭子(Simon)', type: 'ram', ramAddress: 0x008E, ramValue: 0x02 },
    { code: 'RAM:003D=00', label: 'Boss秒杀', type: 'ram', ramAddress: 0x003D, ramValue: 0 },
  ],

  // ===== 希特勒复活 (Bionic Commando) =====
  '希特勒复活': [
    { code: 'RAM:0779=05', label: '无限血量(横版)', type: 'ram', ramAddress: 0x0779, ramValue: 5 },
    { code: 'RAM:004A=03', label: '无限命', type: 'ram', ramAddress: 0x004A, ramValue: 3 },
    { code: 'RAM:07E0=64', label: '无敌', type: 'ram', ramAddress: 0x07E0, ramValue: 0x64 },
    { code: 'RAM:04CC=01', label: '火箭炮', type: 'ram', ramAddress: 0x04CC, ramValue: 1 },
    { code: 'RAM:04CD=01', label: '广角炮', type: 'ram', ramAddress: 0x04CD, ramValue: 1 },
    { code: 'RAM:04CF=01', label: '三向炮', type: 'ram', ramAddress: 0x04CF, ramValue: 1 },
    { code: 'RAM:04D4=01', label: '防弹衣', type: 'ram', ramAddress: 0x04D4, ramValue: 1 },
    { code: 'RAM:04DD=01', label: '连射装置', type: 'ram', ramAddress: 0x04DD, ramValue: 1 },
  ],

  // ===== 双截龙 (Double Dragon) =====
  '双截龙': [
    { code: 'RAM:0043=04', label: '无限命 P1', type: 'ram', ramAddress: 0x0043, ramValue: 4 },
    { code: 'RAM:03B4=50', label: '无限血量 P1', type: 'ram', ramAddress: 0x03B4, ramValue: 0x50 },
    { code: 'RAM:0040=07', label: '满技能(全招式)', type: 'ram', ramAddress: 0x0040, ramValue: 7 },
    { code: 'RAM:0505=99', label: '无限时间', type: 'ram', ramAddress: 0x0505, ramValue: 0x99 },
    { code: 'RAM:0396=80', label: '永远持棒球棍', type: 'ram', ramAddress: 0x0396, ramValue: 0x80 },
  ],

  // ===== 双截龙2 (Double Dragon II) =====
  '双截龙2': [
    { code: 'RAM:0432=05', label: '无限命 P1', type: 'ram', ramAddress: 0x0432, ramValue: 5 },
    { code: 'RAM:0433=09', label: '无限命 P2', type: 'ram', ramAddress: 0x0433, ramValue: 9 },
    { code: 'RAM:041E=83', label: '无限血量 P1', type: 'ram', ramAddress: 0x041E, ramValue: 0x83 },
    { code: 'RAM:041F=83', label: '无限血量 P2', type: 'ram', ramAddress: 0x041F, ramValue: 0x83 },
    { code: 'RAM:03CC=F0', label: '近似无敌', type: 'ram', ramAddress: 0x03CC, ramValue: 0xF0 },
  ],

  // ===== 双截龙3 (Double Dragon III) =====
  '双截龙3': [
    { code: 'RAM:045D=84', label: '无限血量(全角色)', type: 'ram', ramAddress: 0x045D, ramValue: 0x84 },
    { code: 'RAM:045E=50', label: '无限血量 P2', type: 'ram', ramAddress: 0x045E, ramValue: 0x50 },
    { code: 'RAM:06DF=05', label: '无限双截棍(Billy)', type: 'ram', ramAddress: 0x06DF, ramValue: 5 },
    { code: 'RAM:06E3=05', label: '无限铁爪(Chin)', type: 'ram', ramAddress: 0x06E3, ramValue: 5 },
    { code: 'RAM:06E1=14', label: '无限手里剑(Ranzou)', type: 'ram', ramAddress: 0x06E1, ramValue: 0x14 },
  ],

  // ===== 忍者龙剑传 (Ninja Gaiden) =====
  '忍者龙剑传': [
    { code: 'RAM:0076=03', label: '无限命', type: 'ram', ramAddress: 0x0076, ramValue: 3 },
    { code: 'RAM:0065=10', label: '无限血量', type: 'ram', ramAddress: 0x0065, ramValue: 0x10 },
    { code: 'RAM:0064=63', label: '满忍术能量', type: 'ram', ramAddress: 0x0064, ramValue: 0x63 },
    { code: 'RAM:0063=91', label: '无限时间', type: 'ram', ramAddress: 0x0063, ramValue: 0x91 },
    { code: 'RAM:00C9=80', label: '永远火波忍术', type: 'ram', ramAddress: 0x00C9, ramValue: 0x80 },
    { code: 'RAM:0095=FA', label: '无敌(被击后长时间闪)', type: 'ram', ramAddress: 0x0095, ramValue: 0xFA },
    { code: 'RAM:0497=00', label: '一击秒Boss', type: 'ram', ramAddress: 0x0497, ramValue: 0 },
  ],

  // ===== 忍者龙剑传2 (Ninja Gaiden II) =====
  '忍者龙剑传2': [
    { code: 'RAM:00A5=03', label: '无限命', type: 'ram', ramAddress: 0x00A5, ramValue: 3 },
    { code: 'RAM:0080=16', label: '无限血量', type: 'ram', ramAddress: 0x0080, ramValue: 0x16 },
    { code: 'RAM:00AE=63', label: '满忍术能量', type: 'ram', ramAddress: 0x00AE, ramValue: 0x63 },
    { code: 'RAM:0068=09', label: '无敌', type: 'ram', ramAddress: 0x0068, ramValue: 9 },
    { code: 'RAM:060F=01', label: '一击秒Boss', type: 'ram', ramAddress: 0x060F, ramValue: 1 },
    { code: 'RAM:007D=02', label: '永远火波忍术', type: 'ram', ramAddress: 0x007D, ramValue: 2 },
  ],

  // ===== 忍者龙剑传3 (Ninja Gaiden III) =====
  '忍者龙剑传3': [
    { code: 'RAM:00C3=03', label: '无限命', type: 'ram', ramAddress: 0x00C3, ramValue: 3 },
    { code: 'RAM:00A7=10', label: '无限血量', type: 'ram', ramAddress: 0x00A7, ramValue: 0x10 },
    { code: 'RAM:00AD=20', label: '无敌', type: 'ram', ramAddress: 0x00AD, ramValue: 0x20 },
    { code: 'RAM:00C7=09', label: '无限时间', type: 'ram', ramAddress: 0x00C7, ramValue: 9 },
    { code: 'RAM:00CD=63', label: '满忍术能量', type: 'ram', ramAddress: 0x00CD, ramValue: 0x63 },
    { code: 'RAM:00A8=01', label: '一击秒Boss', type: 'ram', ramAddress: 0x00A8, ramValue: 1 },
  ],

  // ===== 忍者神龟2 (TMNT II) =====
  '忍者神龟2': [
    { code: 'RAM:004D=09', label: '无限命 P1', type: 'ram', ramAddress: 0x004D, ramValue: 9 },
    { code: 'RAM:004E=09', label: '无限命 P2', type: 'ram', ramAddress: 0x004E, ramValue: 9 },
    { code: 'RAM:0568=55', label: '无限血量 P1', type: 'ram', ramAddress: 0x0568, ramValue: 0x55 },
    { code: 'RAM:056A=55', label: '无限血量 P2', type: 'ram', ramAddress: 0x056A, ramValue: 0x55 },
    { code: 'RAM:0093=2B', label: '无敌 P1', type: 'ram', ramAddress: 0x0093, ramValue: 0x2B },
    { code: 'RAM:0094=2B', label: '无敌 P2', type: 'ram', ramAddress: 0x0094, ramValue: 0x2B },
    { code: 'RAM:03D3=03', label: '无限续关', type: 'ram', ramAddress: 0x03D3, ramValue: 3 },
  ],

  // ===== 松鼠大作战 (Chip 'n Dale) =====
  '松鼠大作战': [
    { code: 'RAM:05B6=85', label: '无限命 P1', type: 'ram', ramAddress: 0x05B6, ramValue: 0x85 },
    { code: 'RAM:05E6=85', label: '无限命 P2', type: 'ram', ramAddress: 0x05E6, ramValue: 0x85 },
    { code: 'RAM:005E=FA', label: '无敌 P1', type: 'ram', ramAddress: 0x005E, ramValue: 0xFA },
    { code: 'RAM:005F=FA', label: '无敌 P2', type: 'ram', ramAddress: 0x005F, ramValue: 0xFA },
    { code: 'RAM:0210=18', label: '无限血量 P1', type: 'ram', ramAddress: 0x0210, ramValue: 0x18 },
    { code: 'RAM:00F8=05', label: '无限续关', type: 'ram', ramAddress: 0x00F8, ramValue: 5 },
  ],

  // ===== 松鼠大作战2 (Chip 'n Dale 2) =====
  '松鼠大作战2': [
    { code: 'RAM:00A7=09', label: '无限命 P1', type: 'ram', ramAddress: 0x00A7, ramValue: 9 },
    { code: 'RAM:00A8=09', label: '无限命 P2', type: 'ram', ramAddress: 0x00A8, ramValue: 9 },
    { code: 'RAM:03D4=03', label: '无限血量 P1', type: 'ram', ramAddress: 0x03D4, ramValue: 3 },
    { code: 'RAM:00D8=03', label: '无敌 P1', type: 'ram', ramAddress: 0x00D8, ramValue: 3 },
    { code: 'RAM:053E=35', label: '无限续关', type: 'ram', ramAddress: 0x053E, ramValue: 0x35 },
  ],

  // ===== 洛克人 (Mega Man) =====
  '洛克人': [
    { code: 'RAM:006A=1C', label: '无限血量', type: 'ram', ramAddress: 0x006A, ramValue: 0x1C },
    { code: 'RAM:00A6=09', label: '无限命', type: 'ram', ramAddress: 0x00A6, ramValue: 9 },
    { code: 'RAM:0055=5A', label: '无敌', type: 'ram', ramAddress: 0x0055, ramValue: 0x5A },
    { code: 'RAM:06C1=00', label: 'Boss秒杀', type: 'ram', ramAddress: 0x06C1, ramValue: 0 },
    { code: 'RAM:006B=1C', label: '无限剪刀人武器', type: 'ram', ramAddress: 0x006B, ramValue: 0x1C },
    { code: 'RAM:006E=1C', label: '无限火焰人武器', type: 'ram', ramAddress: 0x006E, ramValue: 0x1C },
    { code: 'RAM:006C=1C', label: '无限冰人武器', type: 'ram', ramAddress: 0x006C, ramValue: 0x1C },
  ],

  // ===== 洛克人2 (Mega Man 2) =====
  '洛克人2': [
    { code: 'RAM:06C0=30', label: '无限血量', type: 'ram', ramAddress: 0x06C0, ramValue: 0x30 },
    { code: 'RAM:00A8=04', label: '无限命', type: 'ram', ramAddress: 0x00A8, ramValue: 4 },
    { code: 'RAM:004B=02', label: '无敌', type: 'ram', ramAddress: 0x004B, ramValue: 2 },
    { code: 'RAM:06C1=00', label: 'Boss秒杀', type: 'ram', ramAddress: 0x06C1, ramValue: 0 },
    { code: 'RAM:00A2=1E', label: '无限金属人', type: 'ram', ramAddress: 0x00A2, ramValue: 0x1E },
    { code: 'RAM:009D=1E', label: '无限气流人', type: 'ram', ramAddress: 0x009D, ramValue: 0x1E },
    { code: 'RAM:00A3=1E', label: '无限坠落人', type: 'ram', ramAddress: 0x00A3, ramValue: 0x1E },
    { code: 'RAM:00A7=03', label: '无限E罐', type: 'ram', ramAddress: 0x00A7, ramValue: 3 },
  ],

  // ===== 洛克人3 (Mega Man 3) =====
  '洛克人3': [
    { code: 'RAM:00A2=9F', label: '无限血量', type: 'ram', ramAddress: 0x00A2, ramValue: 0x9F },
    { code: 'RAM:00AE=09', label: '无限命', type: 'ram', ramAddress: 0x00AE, ramValue: 9 },
    { code: 'RAM:0039=39', label: '无敌', type: 'ram', ramAddress: 0x0039, ramValue: 0x39 },
    { code: 'RAM:04FF=00', label: 'Boss秒杀', type: 'ram', ramAddress: 0x04FF, ramValue: 0 },
    { code: 'RAM:00AF=09', label: '无限E罐', type: 'ram', ramAddress: 0x00AF, ramValue: 9 },
  ],

  // ===== 洛克人4 (Mega Man 4) =====
  '洛克人4': [
    { code: 'RAM:00B0=9F', label: '无限血量', type: 'ram', ramAddress: 0x00B0, ramValue: 0x9F },
    { code: 'RAM:00A1=09', label: '无限命', type: 'ram', ramAddress: 0x00A1, ramValue: 9 },
    { code: 'RAM:003C=1F', label: '无敌', type: 'ram', ramAddress: 0x003C, ramValue: 0x1F },
    { code: 'RAM:00BF=00', label: 'Boss秒杀', type: 'ram', ramAddress: 0x00BF, ramValue: 0 },
    { code: 'RAM:00BC=9F', label: '无限时间停止', type: 'ram', ramAddress: 0x00BC, ramValue: 0x9F },
    { code: 'RAM:00B9=9F', label: '无限钻头炸弹', type: 'ram', ramAddress: 0x00B9, ramValue: 0x9F },
  ],

  // ===== 洛克人5 (Mega Man 5) =====
  '洛克人5': [
    { code: 'RAM:00B0=9F', label: '无限血量', type: 'ram', ramAddress: 0x00B0, ramValue: 0x9F },
    { code: 'RAM:00BF=09', label: '无限命', type: 'ram', ramAddress: 0x00BF, ramValue: 9 },
    { code: 'RAM:05B8=2D', label: '无敌', type: 'ram', ramAddress: 0x05B8, ramValue: 0x2D },
    { code: 'RAM:0458=00', label: 'Boss秒杀', type: 'ram', ramAddress: 0x0458, ramValue: 0 },
    { code: 'RAM:00BC=9F', label: '无限Beat', type: 'ram', ramAddress: 0x00BC, ramValue: 0x9F },
    { code: 'RAM:00BA=9F', label: '无限Rush Coil', type: 'ram', ramAddress: 0x00BA, ramValue: 0x9F },
  ],

  // ===== 洛克人6 (Mega Man 6) =====
  '洛克人6': [
    { code: 'RAM:03E5=1B', label: '无限血量', type: 'ram', ramAddress: 0x03E5, ramValue: 0x1B },
    { code: 'RAM:00A9=09', label: '无限命', type: 'ram', ramAddress: 0x00A9, ramValue: 9 },
    { code: 'RAM:00A2=36', label: '无敌', type: 'ram', ramAddress: 0x00A2, ramValue: 0x36 },
    { code: 'RAM:03ED=00', label: 'Boss秒杀', type: 'ram', ramAddress: 0x03ED, ramValue: 0 },
    { code: 'RAM:0694=01', label: 'POW套装', type: 'ram', ramAddress: 0x0694, ramValue: 1 },
    { code: 'RAM:0695=01', label: 'JET套装', type: 'ram', ramAddress: 0x0695, ramValue: 1 },
  ],

  // ===== 冒险岛 (Adventure Island) =====
  '冒险岛': [
    { code: 'RAM:003F=09', label: '无限命', type: 'ram', ramAddress: 0x003F, ramValue: 9 },
    { code: 'RAM:0075=01', label: '无敌', type: 'ram', ramAddress: 0x0075, ramValue: 1 },
    { code: 'RAM:0076=0F', label: '无限时间', type: 'ram', ramAddress: 0x0076, ramValue: 0x0F },
    { code: 'RAM:006E=FF', label: '永远滑板', type: 'ram', ramAddress: 0x006E, ramValue: 0xFF },
  ],

  // ===== 冒险岛2 (Adventure Island II) =====
  '冒险岛2': [
    { code: 'RAM:07D2=09', label: '无限命', type: 'ram', ramAddress: 0x07D2, ramValue: 9 },
    { code: 'RAM:07D3=0F', label: '无限体力', type: 'ram', ramAddress: 0x07D3, ramValue: 0x0F },
    { code: 'RAM:07C7=01', label: '无敌', type: 'ram', ramAddress: 0x07C7, ramValue: 1 },
    { code: 'RAM:07D5=01', label: '永远持斧头', type: 'ram', ramAddress: 0x07D5, ramValue: 1 },
  ],

  // ===== 冒险岛3 (Adventure Island 3) =====
  '冒险岛3': [
    { code: 'RAM:0394=09', label: '无限命', type: 'ram', ramAddress: 0x0394, ramValue: 9 },
    { code: 'RAM:0081=01', label: '无敌', type: 'ram', ramAddress: 0x0081, ramValue: 1 },
    { code: 'RAM:0390=09', label: '无限时间', type: 'ram', ramAddress: 0x0390, ramValue: 9 },
  ],

  // ===== 星之卡比 (Kirby's Adventure) =====
  '星之卡比': [
    { code: 'RAM:0597=2F', label: '无限血量', type: 'ram', ramAddress: 0x0597, ramValue: 0x2F },
    { code: 'RAM:0599=09', label: '无限命', type: 'ram', ramAddress: 0x0599, ramValue: 9 },
    { code: 'RAM:05F9=02', label: '无敌', type: 'ram', ramAddress: 0x05F9, ramValue: 2 },
  ],

  // ===== 银河战士 (Metroid) =====
  '银河战士': [
    { code: 'RAM:0070=0B', label: '完全无敌', type: 'ram', ramAddress: 0x0070, ramValue: 0x0B },
    { code: 'RAM:0107=04', label: '无限血量', type: 'ram', ramAddress: 0x0107, ramValue: 4 },
    { code: 'RAM:6877=10', label: '无限血量罐', type: 'ram', ramAddress: 0x6877, ramValue: 0x10 },
    { code: 'RAM:6879=FF', label: '无限导弹', type: 'ram', ramAddress: 0x6879, ramValue: 0xFF },
    { code: 'RAM:6878=FF', label: '全道具', type: 'ram', ramAddress: 0x6878, ramValue: 0xFF },
  ],

  // ===== 1942 =====
  '1942': [
    { code: 'RAM:0432=03', label: '无限命', type: 'ram', ramAddress: 0x0432, ramValue: 3 },
    { code: 'RAM:0436=03', label: '无限翻滚', type: 'ram', ramAddress: 0x0436, ramValue: 3 },
    { code: 'RAM:048E=88', label: '无敌', type: 'ram', ramAddress: 0x048E, ramValue: 0x88 },
  ],

  // ===== 沙罗曼蛇 (Life Force) =====
  '沙罗曼蛇': [
    { code: 'RAM:0034=03', label: '无限命 P1', type: 'ram', ramAddress: 0x0034, ramValue: 3 },
    { code: 'RAM:0035=03', label: '无限命 P2', type: 'ram', ramAddress: 0x0035, ramValue: 3 },
    { code: 'RAM:0084=C0', label: '完全无敌 P1', type: 'ram', ramAddress: 0x0084, ramValue: 0xC0 },
    { code: 'RAM:0085=C0', label: '完全无敌 P2', type: 'ram', ramAddress: 0x0085, ramValue: 0xC0 },
    { code: 'RAM:0082=09', label: '永远护盾', type: 'ram', ramAddress: 0x0082, ramValue: 9 },
    { code: 'RAM:0460=00', label: 'Boss秒杀', type: 'ram', ramAddress: 0x0460, ramValue: 0 },
  ],

  // ===== 宇宙巡航机 (Gradius) =====
  '宇宙巡航机': [
    { code: 'RAM:0020=05', label: '无限命', type: 'ram', ramAddress: 0x0020, ramValue: 5 },
    { code: 'RAM:0040=0F', label: '最高速度', type: 'ram', ramAddress: 0x0040, ramValue: 0x0F },
    { code: 'RAM:0041=01', label: '导弹', type: 'ram', ramAddress: 0x0041, ramValue: 1 },
    { code: 'RAM:0045=02', label: '满Option', type: 'ram', ramAddress: 0x0045, ramValue: 2 },
    { code: 'RAM:0046=02', label: '护盾', type: 'ram', ramAddress: 0x0046, ramValue: 2 },
  ],

  // ===== 超惑星战记 (Blaster Master) =====
  '超惑星战记': [
    { code: 'RAM:040D=FF', label: '无限血量', type: 'ram', ramAddress: 0x040D, ramValue: 0xFF },
    { code: 'RAM:00DD=03', label: '无限命', type: 'ram', ramAddress: 0x00DD, ramValue: 3 },
    { code: 'RAM:0409=80', label: '无敌', type: 'ram', ramAddress: 0x0409, ramValue: 0x80 },
    { code: 'RAM:0092=00', label: '永远超级枪', type: 'ram', ramAddress: 0x0092, ramValue: 0 },
    { code: 'RAM:06F0=63', label: '无限追踪导弹', type: 'ram', ramAddress: 0x06F0, ramValue: 0x63 },
    { code: 'RAM:06F1=63', label: '无限雷电', type: 'ram', ramAddress: 0x06F1, ramValue: 0x63 },
    { code: 'RAM:06F2=63', label: '无限多弹头', type: 'ram', ramAddress: 0x06F2, ramValue: 0x63 },
    { code: 'RAM:047D=00', label: 'Boss秒杀', type: 'ram', ramAddress: 0x047D, ramValue: 0 },
  ],

  // ===== 赤影战士 (Shadow of the Ninja) =====
  '赤影战士': [
    { code: 'RAM:06F0=10', label: '无限血量', type: 'ram', ramAddress: 0x06F0, ramValue: 0x10 },
    { code: 'RAM:0601=26', label: '无敌', type: 'ram', ramAddress: 0x0601, ramValue: 0x26 },
    { code: 'RAM:0662=63', label: '无限弹药', type: 'ram', ramAddress: 0x0662, ramValue: 0x63 },
    { code: 'RAM:0044=09', label: '无限续关', type: 'ram', ramAddress: 0x0044, ramValue: 9 },
  ],

  // ===== 快打旋风 (Mighty Final Fight) =====
  '快打旋风': [
    { code: 'RAM:003E=09', label: '无限命', type: 'ram', ramAddress: 0x003E, ramValue: 9 },
    { code: 'RAM:003A=30', label: '无限血量', type: 'ram', ramAddress: 0x003A, ramValue: 0x30 },
    { code: 'RAM:003B=25', label: '无敌', type: 'ram', ramAddress: 0x003B, ramValue: 0x25 },
    { code: 'RAM:006B=05', label: '满级', type: 'ram', ramAddress: 0x006B, ramValue: 5 },
    { code: 'RAM:00A9=01', label: '永远持武器', type: 'ram', ramAddress: 0x00A9, ramValue: 1 },
  ],

  // ===== 忍者蛙 (Battletoads) =====
  '忍者蛙': [
    { code: 'RAM:0011=05', label: '无限命 P1', type: 'ram', ramAddress: 0x0011, ramValue: 5 },
    { code: 'RAM:0012=05', label: '无限命 P2', type: 'ram', ramAddress: 0x0012, ramValue: 5 },
    { code: 'RAM:051A=47', label: '无限血量 P1', type: 'ram', ramAddress: 0x051A, ramValue: 0x47 },
    { code: 'RAM:0574=0A', label: '无敌 P1', type: 'ram', ramAddress: 0x0574, ramValue: 0x0A },
    { code: 'RAM:0575=0A', label: '无敌 P2', type: 'ram', ramAddress: 0x0575, ramValue: 0x0A },
  ],

  // ===== 成龙踢馆 =====
  '成龙踢馆': [
    { code: 'SXVTSOVK', label: '无限命(GG)', type: 'genie' },
    { code: 'SXNYOOSE', label: '不减血(GG)', type: 'genie' },
  ],

  // ===== 米老鼠大冒险 (Mickey Mousecapade) =====
  '米老鼠大冒险': [
    { code: 'RAM:00C1=09', label: '无限命', type: 'ram', ramAddress: 0x00C1, ramValue: 9 },
    { code: 'RAM:00C2=0C', label: '无限血量', type: 'ram', ramAddress: 0x00C2, ramValue: 0x0C },
    { code: 'RAM:00BB=43', label: '无敌', type: 'ram', ramAddress: 0x00BB, ramValue: 0x43 },
    { code: 'RAM:00BC=01', label: '开局可射击', type: 'ram', ramAddress: 0x00BC, ramValue: 1 },
  ],

  // ===== 唐老鸭历险记2 (DuckTales 2) =====
  '唐老鸭历险记2': [
    { code: 'RAM:00CE=09', label: '无限命', type: 'ram', ramAddress: 0x00CE, ramValue: 9 },
    { code: 'RAM:00CF=48', label: '无限血量', type: 'ram', ramAddress: 0x00CF, ramValue: 0x48 },
    { code: 'RAM:00AF=02', label: '无敌', type: 'ram', ramAddress: 0x00AF, ramValue: 2 },
  ],

  // ===== 光之神话 (Kid Icarus) =====
  '光之神话': [
    { code: 'RAM:00A6=27', label: '无限血量', type: 'ram', ramAddress: 0x00A6, ramValue: 0x27 },
    { code: 'RAM:00A5=08', label: '永远飞行', type: 'ram', ramAddress: 0x00A5, ramValue: 8 },
    { code: 'RAM:006F=00', label: '免疫茄子变身', type: 'ram', ramAddress: 0x006F, ramValue: 0 },
    { code: 'RAM:006B=00', label: 'Boss秒杀', type: 'ram', ramAddress: 0x006B, ramValue: 0 },
    { code: 'RAM:014F=63', label: '99锤子', type: 'ram', ramAddress: 0x014F, ramValue: 0x63 },
    { code: 'RAM:0150=63', label: '99羽毛', type: 'ram', ramAddress: 0x0150, ramValue: 0x63 },
  ],

  // ===== 超越地平线 (Over Horizon) =====
  '超越地平线': [
    { code: 'SZVUSSVK', label: '无限命(GG)', type: 'genie' },
  ],

  // ===== 兵蜂 (TwinBee) =====
  '兵蜂': [
    { code: 'RAM:0080=99', label: '无限命 P1', type: 'ram', ramAddress: 0x0080, ramValue: 0x99 },
    { code: 'RAM:0093=10', label: '无敌', type: 'ram', ramAddress: 0x0093, ramValue: 0x10 },
    { code: 'RAM:0088=03', label: '不掉翅膀/防弹', type: 'ram', ramAddress: 0x0088, ramValue: 3 },
    { code: 'RAM:07C7=01', label: '三向射击', type: 'ram', ramAddress: 0x07C7, ramValue: 1 },
  ],

  // ===== 梦之勇士 (Little Nemo) =====
  '梦之勇士': [
    { code: 'RAM:008E=09', label: '无限命', type: 'ram', ramAddress: 0x008E, ramValue: 9 },
    { code: 'RAM:05D0=03', label: '无限血量', type: 'ram', ramAddress: 0x05D0, ramValue: 3 },
    { code: 'RAM:0630=03', label: '无敌', type: 'ram', ramAddress: 0x0630, ramValue: 3 },
    { code: 'RAM:008C=08', label: '无限钥匙', type: 'ram', ramAddress: 0x008C, ramValue: 8 },
    { code: 'RAM:0540=FF', label: '飞行', type: 'ram', ramAddress: 0x0540, ramValue: 0xFF },
  ],

  // ===== 越野摩托车 (Excitebike) =====
  '越野摩托车': [
    { code: 'RAM:03B6=00', label: '永不过热', type: 'ram', ramAddress: 0x03B6, ramValue: 0 },
    { code: 'RAM:0069=00', label: '无限时间(秒)', type: 'ram', ramAddress: 0x0069, ramValue: 0 },
    { code: 'RAM:0068=00', label: '无限时间(分)', type: 'ram', ramAddress: 0x0068, ramValue: 0 },
  ],

  // ===== 超级马里奥兄弟-路易基 =====
  '超级马里奥兄弟-路易基': [
    { code: 'RAM:075A=09', label: '无限命', type: 'ram', ramAddress: 0x075A, ramValue: 9 },
    { code: 'RAM:079E=07', label: '无敌', type: 'ram', ramAddress: 0x079E, ramValue: 0x07 },
  ],

  // ===== 水管工马里奥 =====
  '水管工马里奥': [
    { code: 'RAM:0045=05', label: '无限命', type: 'ram', ramAddress: 0x0045, ramValue: 5 },
  ],

  // ===== 空中魂斗罗 =====
  '空中魂斗罗': [
    { code: 'RAM:0032=09', label: '无限命 P1', type: 'ram', ramAddress: 0x0032, ramValue: 9 },
  ],

  // ===== 塞尔达传说 =====
  '塞尔达传说': [
    { code: 'AVVLAUSZ', label: '不减血(GG)', type: 'genie' },
  ],

  // ===== 三目童子 =====
  '三目童子': [
    { code: 'RAM:0098=05', label: '无限命', type: 'ram', ramAddress: 0x0098, ramValue: 5 },
    { code: 'RAM:0090=20', label: '满血', type: 'ram', ramAddress: 0x0090, ramValue: 0x20 },
  ],

  // ===== 马里奥兄弟2 =====
  '马里奥兄弟2': [
    { code: 'ANNEEGEY', label: '全角色浮空跳(GG)', type: 'genie' },
    { code: 'AAEEZGPA', label: '超级跳跃(GG)', type: 'genie' },
  ],

  // ===== 功夫兔 =====
  '功夫兔': [
    { code: 'XTVATSSE', label: '无限血量(GG)', type: 'genie' },
    { code: 'SZVKOTVG', label: '无限命(GG)', type: 'genie' },
  ],

  // ===== 脱狱 =====
  '脱狱': [
    { code: 'GZOUVUSA', label: '无限血量(GG)', type: 'genie' },
    { code: 'LVUEIZZA', label: '99条命(GG)', type: 'genie' },
  ],

  // ===== 兔宝宝大冒险 =====
  '兔宝宝大冒险': [
    { code: 'RAM:0625=52', label: '无敌', type: 'ram', ramAddress: 0x0625, ramValue: 0x52 },
    { code: 'RAM:07E0=09', label: '无限命', type: 'ram', ramAddress: 0x07E0, ramValue: 9 },
    { code: 'RAM:07E1=63', label: '满胡萝卜', type: 'ram', ramAddress: 0x07E1, ramValue: 0x63 },
  ],

  // ===== 忍者神龟格斗 =====
  '忍者神龟格斗': [
    { code: 'GXKVKXVK', label: '无限时间(GG)', type: 'genie' },
    { code: 'OKKEZTVG', label: '无限续关(GG)', type: 'genie' },
  ],

  // ===== 沙罗曼蛇2 =====
  '沙罗曼蛇2': [
    { code: 'RAM:0034=03', label: '无限命 P1', type: 'ram', ramAddress: 0x0034, ramValue: 3 },
    { code: 'RAM:0084=C0', label: '无敌 P1', type: 'ram', ramAddress: 0x0084, ramValue: 0xC0 },
  ],

  // ===== 炸弹人 (Bomberman) =====
  '炸弹人': [
    { code: 'RAM:0068=09', label: '无限命', type: 'ram', ramAddress: 0x0068, ramValue: 9 },
    { code: 'RAM:007A=FF', label: '永久无敌', type: 'ram', ramAddress: 0x007A, ramValue: 0xFF },
    { code: 'RAM:0073=F0', label: '最大爆炸范围', type: 'ram', ramAddress: 0x0073, ramValue: 0xF0 },
    { code: 'RAM:0074=0A', label: '最大炸弹数(10)', type: 'ram', ramAddress: 0x0074, ramValue: 0x0A },
    { code: 'RAM:0077=01', label: '遥控引爆', type: 'ram', ramAddress: 0x0077, ramValue: 0x01 },
    { code: 'RAM:0093=C8', label: '无限时间', type: 'ram', ramAddress: 0x0093, ramValue: 0xC8 },
  ],
  'Bomberman': [
    { code: 'RAM:0068=09', label: 'Infinite Lives', type: 'ram', ramAddress: 0x0068, ramValue: 9 },
    { code: 'RAM:007A=FF', label: 'Invincible', type: 'ram', ramAddress: 0x007A, ramValue: 0xFF },
    { code: 'RAM:0073=F0', label: 'Max Explosion Range', type: 'ram', ramAddress: 0x0073, ramValue: 0xF0 },
    { code: 'RAM:0074=0A', label: 'Max Bombs (10)', type: 'ram', ramAddress: 0x0074, ramValue: 0x0A },
    { code: 'RAM:0077=01', label: 'Remote Detonation', type: 'ram', ramAddress: 0x0077, ramValue: 0x01 },
  ],

  // ===== 空条目 =====
  '彩虹岛': [],
  '怒之铁拳': [],
  '银河战士2': [],
  '热血格斗传说': [],
  '街霸3': [],
  '街霸6-12人': [],
  '铁拳2': [],
  '饿狼传说2': [],
  '真人快打3': [],
  'Legend of Zelda': [
    { code: 'AVVLAUSZ', label: 'No Damage(GG)', type: 'genie' },
  ],
};

let nostalgistInstance: Nostalgist | null = null;

// Game Genie code validation (6 or 8 char codes using APZLGITYEOXUKSVN)
const GG_CHARS = new Set('APZLGITYEOXUKSVN'.split(''));
function isValidGameGenie(code: string): boolean {
  const clean = code.replace(/\+/g, '');
  if (clean.length !== 6 && clean.length !== 8) return false;
  return [...clean].every(c => GG_CHARS.has(c));
}

class CheatService {
  cheats: Cheat[] = [];

  setNES(_nes: any) {
    // Legacy compatibility - no-op for WASM core
  }

  setNostalgist(instance: Nostalgist) {
    nostalgistInstance = instance;
    console.log('[Cheat] setNostalgist called, instance:', !!instance, 'existing cheats:', this.cheats.length);
    // Re-apply any existing cheats
    this._syncCheats();
  }

  getPresetsForGame(gameName: string): PresetCheat[] {
    if (PRESET_CHEATS[gameName]) return PRESET_CHEATS[gameName];
    const lower = gameName.toLowerCase();
    for (const [key, presets] of Object.entries(PRESET_CHEATS)) {
      if (lower.includes(key.toLowerCase()) || key.toLowerCase().includes(lower)) {
        return presets;
      }
    }
    return [];
  }

  addCheat(code: string, label?: string, preset?: PresetCheat): boolean {
    const cleanCode = code.toUpperCase().replace(/\s/g, '');
    console.log(`[Cheat] addCheat: code=${cleanCode}, type=${preset?.type}, nostalgist=${!!nostalgistInstance}`);
    if (this.cheats.some(c => c.code === cleanCode)) return false;

    let type: 'genie' | 'ram' = 'genie';
    let ramAddress: number | undefined;
    let ramValue: number | undefined;

    if (preset?.type === 'ram' || cleanCode.startsWith('RAM:')) {
      type = 'ram';
      if (preset?.ramAddress !== undefined) {
        ramAddress = preset.ramAddress;
        ramValue = preset.ramValue;
      } else {
        const match = cleanCode.match(/^RAM:([0-9A-F]+)=([0-9A-F]+)$/);
        if (!match) return false;
        ramAddress = parseInt(match[1], 16);
        ramValue = parseInt(match[2], 16);
      }
    } else {
      // Validate Game Genie format
      // For multi-codes (e.g. "AAELIGPA+GZXUPUVS"), validate each part
      const parts = cleanCode.split('+');
      for (const part of parts) {
        if (!isValidGameGenie(part)) return false;
      }
    }

    this.cheats.push({ code: cleanCode, label: label || cleanCode, enabled: true, type, ramAddress, ramValue });
    this._syncCheats();

    return true;
  }

  removeCheat(code: string): void {
    this.cheats = this.cheats.filter(c => c.code !== code.toUpperCase());
    this._syncCheats();

  }

  toggleCheat(code: string): void {
    const cheat = this.cheats.find(c => c.code === code.toUpperCase());
    if (cheat) {
      cheat.enabled = !cheat.enabled;
      this._syncCheats();
  
    }
  }

  clearAll(): void {
    this.cheats = [];
    this._syncCheats();
  }

  /**
   * Sync all cheats (RAM + Game Genie) via RetroArch _cmd_cheat_* WASM API.
   * 
   * Both RAM codes (format "ADDR:VAL") and Game Genie codes go through the same
   * RetroArch cheat system — no direct memory patching needed.
   */
  private _syncCheats(): void {
    if (!nostalgistInstance) return;
    try {
      const module = (nostalgistInstance as any).getEmscriptenModule() as any;
      if (!module?._cmd_cheat_realloc) {
        console.warn('[Cheat] _cmd_cheat_realloc not available on module');
        return;
      }

      const enabledCheats = this.cheats.filter(c => c.enabled);

      // Realloc cheat slots (0 clears all)
      module._cmd_cheat_realloc(enabledCheats.length || 0);

      if (enabledCheats.length === 0) {
        module._cmd_cheat_apply_cheats();
        return;
      }

      // Helper: allocate a C string in WASM memory
      const allocStr = (s: string): number => {
        const ptr = module._malloc(s.length + 1);
        if (!ptr) return 0;
        for (let i = 0; i < s.length; i++) {
          module.HEAPU8[ptr + i] = s.charCodeAt(i);
        }
        module.HEAPU8[ptr + s.length] = 0;
        return ptr;
      };

      for (let i = 0; i < enabledCheats.length; i++) {
        const cheat = enabledCheats[i];
        let codeStr: string;

        if (cheat.type === 'ram' && cheat.ramAddress !== undefined && cheat.ramValue !== undefined) {
          // RetroArch RAM cheat format: "ADDR:VAL" (hex, no 0x prefix)
          codeStr = cheat.ramAddress.toString(16).toUpperCase().padStart(4, '0') + ':' +
                    cheat.ramValue.toString(16).toUpperCase().padStart(2, '0');
        } else {
          // Game Genie code as-is
          codeStr = cheat.code;
        }

        const ptr = allocStr(codeStr);
        if (!ptr) continue;

        try {
          module._cmd_cheat_set_code(i, ptr);
          // _cmd_cheat_get_code_state returns 0 initially after set; toggle to enable (state=1)
          const state = module._cmd_cheat_get_code_state(i);
          if (state === 0) {
            module._cmd_cheat_toggle_index(i);
          }
          console.log(`[Cheat] Set slot ${i}: "${codeStr}" state=${module._cmd_cheat_get_code_state(i)}`);
        } catch (e) {
          console.warn(`[Cheat] Failed to set code "${codeStr}":`, e);
        } finally {
          module._free(ptr);
        }
      }

      // Apply all cheats
      module._cmd_cheat_apply_cheats();
      console.log(`[Cheat] Applied ${enabledCheats.length} cheats`);
    } catch (e) {
      console.warn('[Cheat] _syncCheats error:', e);
    }
  }
}

export const cheatService = new CheatService();
export type { Cheat, PresetCheat };
