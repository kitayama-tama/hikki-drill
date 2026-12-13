// ===== 設定ファイル =====
// 動画のURLを、各回の "" の中に貼ります。空のままなら「準備中」と表示されます。
window.DRILL_CONFIG = {
  version: '目次つきPDF印刷版 2026-11-29',
  videos: {
    "2": "https://drive.google.com/file/d/18hwydhunvMWxLfNZ6I_tPCoUtXhRrqyB/view?usp=drivesdk",  // SPI 入門編 第2回 割合・分数・％
    "3": "https://drive.google.com/file/d/1l5Lq91lImwUswyKohLf2kHvTsCe7FMzt/view?usp=drivesdk",  // SPI 入門編 第3回 損益算
    "4": "https://drive.google.com/file/d/1lC-aQRnRf0o7t55LZWj26D8tMuYzsydQ/view?usp=drivesdk",  // SPI 入門編 第4回 仕事算
    "5": "https://drive.google.com/file/d/1hLkau9RVyTTKTaBQK-sqtKtdL1ZxzF-l/view?usp=drivesdk",  // SPI 入門編 第5回 表の読み取り
    "6": "https://drive.google.com/file/d/1oi_zcIRAx6agoVPVCkv-JWlZ7sOYo6BA/view?usp=drivesdk",  // SPI 入門編 第6回 推論
    "7": "https://drive.google.com/file/d/1oc4bvBCYjgbWTyUuISLp12aLXM9MViNu/view?usp=drivesdk",  // SPI 入門編 第7回 場合の数
    "8": "https://drive.google.com/file/d/1kog-B3V8W82vEnNWlLWogYAgV34aG51I/view?usp=drivesdk",  // SPI 入門編 第8回 確率
    "9": "https://drive.google.com/file/d/1V2yBWAiUfInNFuaNEBQ1diegZXvmesqc/view?usp=drivesdk",  // SPI 入門編 第9回 集合
    "10": "https://drive.google.com/file/d/1KOdTwgWYzOJEORzvpzxtB-hjMeqkLSTZ/view?usp=drivesdk",  // SPI 入門編 第10回 速さ
    "11": "https://drive.google.com/file/d/1BbYfbCyt-a_nFPweZH7UJaLgyRzNpKnf/view?usp=drivesdk",  // SPI 入門編 第11回 料金の割引・分割払い・代金の精算
    "12": "https://drive.google.com/file/d/14rhOrUllO7R_cCDXlc5txmMdn4vUbvQL/view?usp=drivesdk",  // SPI 入門編 第12回 資料の読み取り・長文読み取り計算
    "13": "https://drive.google.com/file/d/1jlp0ZfYqfe_4VI8myvBsj_Vk7qIX2oYs/view?usp=drivesdk",  // SPI 入門編 第13回 二語の関係
    "14": "https://drive.google.com/file/d/1KZBpg5NdqdB44QWyw_M_2ewS60uXH94G/view?usp=drivesdk",  // SPI 入門編 第14回 熟語の成り立ち・語句の意味・同音異義語
    "15": "https://drive.google.com/file/d/1CEE18BHWe-CgcV3EmfmIJqURIkaRVqgb/view?usp=drivesdk",  // SPI 入門編 第15回 文の並べ替え
    "16": "https://drive.google.com/file/d/1If6xekZNTcq53o7FaEtVa1Jb9sy42AGH/view?usp=drivesdk",  // SPI 入門編 第16回 空欄補充・長文読解
    "j2": "",  // SPI 実践レベル編 第2回 割合・分数・％
    "a2_2": "",  // SPI 実践レベル編 第2回 part2 比（比の分配・連比・比と式）
    "a2_3": "",  // SPI 実践レベル編 第2回 part3 整数の推測
    "j3": "",  // SPI 実践レベル編 第3回 損益算
    "j4": "",  // SPI 実践レベル編 第4回 仕事算
    "j5": "",  // SPI 実践レベル編 第5回 表の読み取り
    "j6": "",  // SPI 実践レベル編 第6回 推論
    "a6_2": "",  // SPI 実践レベル編 第6回 part2 推論②（順序・位置関係）
    "a6_3": "",  // SPI 実践レベル編 第6回 part3 推論③（対応表：誰が何）
    "a6_4": "",  // SPI 実践レベル編 第6回 part4 推論④（勝敗・リーグ戦）
    "j7": "",  // SPI 実践レベル編 第7回 場合の数
    "j8": "",  // SPI 実践レベル編 第8回 確率
    "j9": "",  // SPI 実践レベル編 第9回 集合
    "j10": "",  // SPI 実践レベル編 第10回 速さ
    "j11": "",  // SPI 実践レベル編 第11回 料金の割引・分割払い・代金の精算
    "j12": "",  // SPI 実践レベル編 第12回 資料の読み取り・長文読み取り計算
    "j13": "",  // SPI 実践レベル編 第13回 二語の関係
    "j14": "",  // SPI 実践レベル編 第14回 熟語の成り立ち・語句の意味・同音異義語
    "j15": "",  // SPI 実践レベル編 第15回 文の並べ替え
    "j16": "",  // SPI 実践レベル編 第16回 空欄補充・長文読解
    "j_bangai": "",  // SPI 実践レベル編 番外編 長文読解（本番並みの長さ）
    "o_gengo": "",  // SPI 応用編 言語 応用問題編
    "o_higengo": "",  // SPI 応用編 非言語 応用問題編
    "o_tsuuka": "https://drive.google.com/file/d/1IcToEBuIb2iYij3ExskpvzuPCqzMDSmK/view?usp=drivesdk",  // SPI 応用編 通過算 特別編
    "tama1": "",  // 玉手箱 玉手箱① 四則逆算（基本）
    "tama2": "",  // 玉手箱 玉手箱② 四則逆算（実践）
    "tama3": "",  // 玉手箱 玉手箱③ 表の空欄推測
    "tama4": "",  // 玉手箱 玉手箱④ 図表の読み取り（基本）
    "tama5": "",  // 玉手箱 玉手箱⑤ 図表の読み取り（実践）
    "tama6": "",  // 玉手箱 玉手箱⑥ 言語（論理的読解）
    "tama7": "",  // 玉手箱 玉手箱⑦ 言語（趣旨判定）
    "tama8": "",  // 玉手箱 玉手箱⑧ 言語（趣旨把握）
    "tama9": "",  // 玉手箱 玉手箱⑨ 総合演習（本番に近い形）
    "cab1": "",  // CAB・GAB CAB① 暗算
    "gab1": "",  // CAB・GAB GAB① 言語（論理的読解）
    "cab2": "",  // CAB・GAB CAB② 法則性
    "gab2": "",  // CAB・GAB GAB② 計数（図表の読み取り）
    "cab3": "",  // CAB・GAB CAB③ 命令表
    "gab3": "",  // CAB・GAB GAB③ 計数の応用と、言語の紛らわしい例
    "cab4": "",  // CAB・GAB CAB④ 暗号
    "cab5": "",  // CAB・GAB CAB⑤ 総合演習（時間配分）
    "tg1": "",  // TG-WEB TG-WEB① 従来型 計数（数列）
    "tg2": "",  // TG-WEB TG-WEB② 従来型 計数（暗号）
    "tg3": "",  // TG-WEB TG-WEB③ 従来型 計数（図形）
    "tg4": "",  // TG-WEB TG-WEB④ 従来型 計数（場合の数・確率・パズル）
    "tg5": "",  // TG-WEB TG-WEB⑤ 従来型 計数（総合演習）
    "tg6": "",  // TG-WEB TG-WEB⑥ 従来型 言語（長文読解）
    "tg7": "",  // TG-WEB TG-WEB⑦ 従来型 言語（空欄補充・並べ替え・語句）
    "tg8": "",  // TG-WEB TG-WEB⑧ 新型 計数（四則逆算・図表）
    "tg9": "",  // TG-WEB TG-WEB⑨ 新型 言語（語彙）
    "tg10": "",  // TG-WEB TG-WEB⑩ 新型 総合演習
    "scoa1": "",  // SCOA SCOA① 数理（計算・方程式・不等式・数列・魔方陣）
    "scoa2": "",  // SCOA SCOA② 数理（割合・速さ・濃度・文章題）
    "scoa3": "",  // SCOA SCOA③ 論理（推論）
    "scoa4": "",  // SCOA SCOA④ 論理（場合の数・集合・サイコロ）
    "scoa5": "",  // SCOA SCOA⑤ 言語（語彙）
    "scoa6": "",  // SCOA SCOA⑥ 言語（読解・敬語）
    "scoa7": "",  // SCOA SCOA⑦ 常識（理科・社会）
    "scoa8": "",  // SCOA SCOA⑧ 英語
    "scoa9": "",  // SCOA SCOA⑨ 総合演習
  },
  slides: {
      "2": "https://drive.google.com/file/d/1s_0nikDIL0GtKxlUqqTU9dC7k2oKFt_N/view?usp=drivesdk",
      "3": "https://drive.google.com/file/d/1mtX3BviCaju3aDsw6nCvNGephMqdR5dU/view?usp=drivesdk",
      "4": "https://drive.google.com/file/d/1-ExlV-YBS0U0khujW4gZ0E4z82b5u0uo/view?usp=drivesdk",
      "5": "https://drive.google.com/file/d/1jBb29uKt2cSvxvXar0_joCJTmSpx8BP6/view?usp=drivesdk",
      "6": "https://drive.google.com/file/d/1ZgOhqICmweVHBUnFq_AqDWBCyTtu0XqF/view?usp=drivesdk",
      "7": "https://drive.google.com/file/d/1EYQlvJbyM6r94zuIu4v51l4ZK1fIYbfx/view?usp=drivesdk",
      "8": "https://drive.google.com/file/d/1p-U07KHrtKNMsZzpw-DroF6oAm1jAIvU/view?usp=drivesdk",
      "9": "https://drive.google.com/file/d/1Uf2BAUR9juGnvVLbguIn5s-cGt2-Nwp1/view?usp=drivesdk",
      "10": "https://drive.google.com/file/d/1YeDHNVDve1O5wHP0kbmBygqq6guaYDIl/view?usp=drivesdk",
      "11": "https://drive.google.com/file/d/1bbU3khUNXQJur-qk2AyE4PaRf8I7YB5u/view?usp=drivesdk",
      "12": "https://drive.google.com/file/d/1pZ2yXL_WIjlolv3T92r5wd9LOn3wFvpB/view?usp=drivesdk",
      "13": "https://drive.google.com/file/d/1gzwFIYBoIzKKudDSaAX4gIOCveh827p3/view?usp=drivesdk",
      "14": "https://drive.google.com/file/d/1Jo2LDbAgxehAwcJOx2OyNYx9GQw3R1cQ/view?usp=drivesdk",
      "15": "https://drive.google.com/file/d/1J88_hNkw7GTxna0QZzsM78tNdjOK3soH/view?usp=drivesdk",
      "16": "https://drive.google.com/file/d/1_KDz8a80zJucThnZMtokmJOIY2B_1gFe/view?usp=drivesdk",
      "o_tsuuka": "https://drive.google.com/file/d/1mbRS2eqyach5_ubJII6PHTtmUYjLRDW3/view?usp=drivesdk"
  },
  // 入門編の「はじめに」（第0回・第1回）
  intro: {spi: [{"t": "試験の概要と種類", "v": "https://drive.google.com/file/d/1KJL1omztfTeu8hKbxJJVFTPwRGGFYY1Y/view?usp=drivesdk", "s": "https://drive.google.com/file/d/1aeBnx0JA0_4hy7p3FHvlZrVLT67UBb2s/view?usp=drivesdk"}, {"t": "全体像と進め方", "v": "https://drive.google.com/file/d/1A3bJvFTmg0Mi_eumjWmrWrN8sOo9kVYR/view?usp=drivesdk", "s": "https://drive.google.com/file/d/1yGMBl4NJkILQ0wzjGJxGwRmiGRrj2z-U/view?usp=drivesdk"}]},
  // 力試しの1問あたりの制限秒数（各シリーズの「本番の目安」。SPIとGABは目安の資料がないため、公表されている標準的な値から設定）
  mockSec: {"2": 90, "3": 90, "4": 90, "5": 90, "6": 90, "7": 90, "8": 90, "9": 90, "10": 90, "11": 90, "12": 90, "13": 60, "14": 60, "15": 60, "16": 60, "j2": 90, "j3": 90, "j4": 90, "j5": 90, "j6": 90, "j7": 90, "j8": 90, "j9": 90, "j10": 90, "j11": 90, "j12": 90, "j13": 60, "j14": 60, "j15": 60, "j16": 60, "j_bangai": 120, "a2_2": 90, "a2_3": 90, "a6_2": 90, "a6_3": 90, "a6_4": 90, "o_higengo": 90, "o_tsuuka": 90, "o_gengo": 60, "tama1": 11, "tama2": 11, "tama3": 60, "tama4": 35, "tama5": 35, "tama6": 28, "tama7": 19, "tama8": 70, "tama9": 30, "cab1": 10, "cab2": 20, "cab3": 30, "cab4": 30, "cab5": 20, "gab1": 47, "gab2": 52, "gab3": 50, "tg6": 60, "tg7": 60, "tg8": 13, "tg9": 12, "tg10": 13, "scoa1": 45, "scoa2": 45, "scoa3": 60, "scoa4": 60, "scoa5": 15, "scoa6": 60, "scoa7": 15, "scoa8": 20, "scoa9": 30, "tg1": 120, "tg2": 120, "tg3": 120, "tg4": 120, "tg5": 120}
};
