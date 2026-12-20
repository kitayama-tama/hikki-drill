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
    "j2": "https://drive.google.com/file/d/1wAsBnuC63mNIBxhRJM_H09SgpKJ97u6W/view?usp=drivesdk",  // SPI 実践レベル編 第2回 割合・分数・％
    "a2_2": "https://drive.google.com/file/d/1rwf45hcDZcCBjbwsaNZpeQWhhaWDmMEH/view?usp=drivesdk",  // SPI 実践レベル編 第2回 part2 比（比の分配・連比・比と式）
    "a2_3": "https://drive.google.com/file/d/1sEfMZ0SDRIhfR6aDkapwJZPL_fR9cvNX/view?usp=drivesdk",  // SPI 実践レベル編 第2回 part3 整数の推測
    "j3": "https://drive.google.com/file/d/1o95ofM4dtbqYoB6_--m9N6jtuLUcjIkI/view?usp=drivesdk",  // SPI 実践レベル編 第3回 損益算
    "j4": "https://drive.google.com/file/d/1aUqcmSFJr2wx3VTkAa25V_C6r1i7JZ0F/view?usp=drivesdk",  // SPI 実践レベル編 第4回 仕事算
    "j5": "https://drive.google.com/file/d/16h48tr68IubpZl2K0PcZyqi36C5Q8n-P/view?usp=drivesdk",  // SPI 実践レベル編 第5回 表の読み取り
    "j6": "https://drive.google.com/file/d/18q_Hphjo7PZXLwlXz49SbtG3vbKMSgz2/view?usp=drivesdk",  // SPI 実践レベル編 第6回 推論
    "a6_2": "https://drive.google.com/file/d/1wYS0C1OfGWKdYYcRBe7zIXhwez5Yqzx_/view?usp=drivesdk",  // SPI 実践レベル編 第6回 part2 推論②（順序・位置関係）
    "a6_3": "https://drive.google.com/file/d/14BSfeX0hbXP45W7l7WEeWIcDgMKDjSAB/view?usp=drivesdk",  // SPI 実践レベル編 第6回 part3 推論③（対応表：誰が何）
    "a6_4": "https://drive.google.com/file/d/1P_AYYpl5mFy9GqmRc-bMBzLQ0z95hDWY/view?usp=drivesdk",  // SPI 実践レベル編 第6回 part4 推論④（勝敗・リーグ戦）
    "j7": "https://drive.google.com/file/d/1zixXii7YgUYs0DIEbx7wGc90vuJt2E87/view?usp=drivesdk",  // SPI 実践レベル編 第7回 場合の数
    "j8": "https://drive.google.com/file/d/1hkSuvKoiWwjl-kRAzSfKH7urWof3qs4U/view?usp=drivesdk",  // SPI 実践レベル編 第8回 確率
    "j9": "https://drive.google.com/file/d/1PufpX-seIHNlipsdIsElRYfnuxX085m5/view?usp=drivesdk",  // SPI 実践レベル編 第9回 集合
    "j10": "https://drive.google.com/file/d/1NgKD0yt57aqcjnQKTkSbrQ6vYDxbiT4G/view?usp=drivesdk",  // SPI 実践レベル編 第10回 速さ
    "j11": "https://drive.google.com/file/d/10D64edMqotbzVI8tHiXPIVMw-3aR0ZuZ/view?usp=drivesdk",  // SPI 実践レベル編 第11回 料金の割引・分割払い・代金の精算
    "j12": "https://drive.google.com/file/d/15UaO6vR_KIBMqNC2goH2g51uFlzQyglk/view?usp=drivesdk",  // SPI 実践レベル編 第12回 資料の読み取り・長文読み取り計算
    "j13": "https://drive.google.com/file/d/1coAJkmHdS5k56ZEripfGfJrF2wWEORwy/view?usp=drivesdk",  // SPI 実践レベル編 第13回 二語の関係
    "j14": "https://drive.google.com/file/d/1V1nrSmjjRnbHA85dGrcSovFqNLBn2dRF/view?usp=drivesdk",  // SPI 実践レベル編 第14回 熟語の成り立ち・語句の意味・同音異義語
    "j15": "https://drive.google.com/file/d/1uFdap88VU--1sA9sfd6z4iZpXackeSlO/view?usp=drivesdk",  // SPI 実践レベル編 第15回 文の並べ替え
    "j16": "https://drive.google.com/file/d/1fLsw2DI9wVdujv-fM9ffHCPjGe99OCyk/view?usp=drivesdk",  // SPI 実践レベル編 第16回 空欄補充・長文読解
    "j_bangai": "https://drive.google.com/file/d/1Q_rtt0KTR7bfA6U9zJxLBlnPqDv6Rmng/view?usp=drivesdk",  // SPI 実践レベル編 番外編 長文読解（本番並みの長さ）
    "o_gengo": "",  // SPI 応用編 言語 応用問題編
    "o_higengo": "",  // SPI 応用編 非言語 応用問題編
    "o_tsuuka": "https://drive.google.com/file/d/1IcToEBuIb2iYij3ExskpvzuPCqzMDSmK/view?usp=drivesdk",  // SPI 応用編 通過算 特別編
    "tama1": "https://drive.google.com/file/d/1kBW6TwZRNy1ojSnMY34A1sS7AfgTPoLc/view?usp=drivesdk",  // 玉手箱 玉手箱① 四則逆算（基本）
    "tama2": "https://drive.google.com/file/d/1_A9bbD1aBOMPUX1gGqPdC0r8JAn07dn-/view?usp=drivesdk",  // 玉手箱 玉手箱② 四則逆算（実践）
    "tama3": "https://drive.google.com/file/d/1v6q0_p1bNCTCtEyRxXdpXFzIo5ge58zF/view?usp=drivesdk",  // 玉手箱 玉手箱③ 表の空欄推測
    "tama4": "https://drive.google.com/file/d/1MdQkIHB8kd4ykzObGrw1G86GdT6HpSU1/view?usp=drivesdk",  // 玉手箱 玉手箱④ 図表の読み取り（基本）
    "tama5": "https://drive.google.com/file/d/1zOaiQRKoofjCLxSHZg9ZPmaXtaPrtibI/view?usp=drivesdk",  // 玉手箱 玉手箱⑤ 図表の読み取り（実践）
    "tama6": "https://drive.google.com/file/d/157xFJZ5higRJB62b5MW6pFtzyEAzysrF/view?usp=drivesdk",  // 玉手箱 玉手箱⑥ 言語（論理的読解）
    "tama7": "https://drive.google.com/file/d/12YCueAG7egePRap7Vt8VvQ3CThykTQHU/view?usp=drivesdk",  // 玉手箱 玉手箱⑦ 言語（趣旨判定）
    "tama8": "https://drive.google.com/file/d/1nFEIl_iffWmm9zv-loBdHqeWrLKM0Jak/view?usp=drivesdk",  // 玉手箱 玉手箱⑧ 言語（趣旨把握）
    "tama9": "https://drive.google.com/file/d/1J-GH2ZrmL9o4K8Gg3d41EbEDMiZwg-xc/view?usp=drivesdk",  // 玉手箱 玉手箱⑨ 総合演習（本番に近い形）
    "cab1": "https://drive.google.com/file/d/1T895t7r9yRGTDLVy8ot2iagwh0SkFz_A/view?usp=drivesdk",  // CAB・GAB CAB① 暗算
    "gab1": "https://drive.google.com/file/d/122B-l7cS4opnsgN98R5TFVyYokJJocLF/view?usp=drivesdk",  // CAB・GAB GAB① 言語（論理的読解）
    "cab2": "https://drive.google.com/file/d/1OiyYZRYSVCl6kDAbVb3QBy6HTzMepM4F/view?usp=drivesdk",  // CAB・GAB CAB② 法則性
    "gab2": "https://drive.google.com/file/d/1C7MCs8Q9Yv9KaC0kwEUqCkOkAjDVwBmP/view?usp=drivesdk",  // CAB・GAB GAB② 計数（図表の読み取り）
    "cab3": "https://drive.google.com/file/d/1hBn2Tqvnj30jrxmd-3eTXKZGCa_pruUj/view?usp=drivesdk",  // CAB・GAB CAB③ 命令表
    "gab3": "https://drive.google.com/file/d/1EVPZg5FfUAT09O8hpq5JZOFLprIN1Quf/view?usp=drivesdk",  // CAB・GAB GAB③ 計数の応用と、言語の紛らわしい例
    "cab4": "https://drive.google.com/file/d/1vPiQtLa0EInshayJgew7kh2Be7-bFPCG/view?usp=drivesdk",  // CAB・GAB CAB④ 暗号
    "cab5": "https://drive.google.com/file/d/1s9MgQBqOJVmdDJlu2p_qU91T7bE9ZvXM/view?usp=drivesdk",  // CAB・GAB CAB⑤ 総合演習（時間配分）
    "gab4": "https://drive.google.com/file/d/1x76hnpBZqEYo9v5TGWv9JwajSJ953X1X/view?usp=drivesdk",  // CAB・GAB GAB実践① 言語（長文・論理的読解）
    "gab5": "https://drive.google.com/file/d/1712BE-pUaz5a3jQ08WIN4KtRzhN5KSvH/view?usp=drivesdk",  // CAB・GAB GAB実践② 計数（複雑な図表の読み取り）
    "gab6": "https://drive.google.com/file/d/1JUDBqUKPvOItvIgiatKRfo9Dv5cBf_4p/view?usp=drivesdk",  // CAB・GAB GAB実践③ 計数の応用と、言語の紛らわしい例
    "tg1": "https://drive.google.com/file/d/1TTS7uOVMkyp2xTmfr4w_42WqunFs9rqM/view?usp=drivesdk",  // TG-WEB TG-WEB① 従来型 計数（数列）
    "tg2": "https://drive.google.com/file/d/1CfzcNFoTPOCwtiqIXAmX7P_5zh-ZCvx0/view?usp=drivesdk",  // TG-WEB TG-WEB② 従来型 計数（暗号）
    "tg3": "https://drive.google.com/file/d/1T9EZBmUP6-_ZDGLDcdqdMrC6oUfSr5t_/view?usp=drivesdk",  // TG-WEB TG-WEB③ 従来型 計数（図形）
    "tg4": "https://drive.google.com/file/d/1yhuY2kF-yJGMvoWLDVsAMrv5dGrTeJWq/view?usp=drivesdk",  // TG-WEB TG-WEB④ 従来型 計数（場合の数・確率・パズル）
    "tg5": "https://drive.google.com/file/d/1pJnF-Q2Z5bko-S4lp7-KIMVGxWGZp7RR/view?usp=drivesdk",  // TG-WEB TG-WEB⑤ 従来型 計数（総合演習）
    "tg6": "https://drive.google.com/file/d/1deoEC4Lcr98as_8Sn0hhKAN4NsL7NfkP/view?usp=drivesdk",  // TG-WEB TG-WEB⑥ 従来型 言語（長文読解）
    "tg7": "https://drive.google.com/file/d/10PVygSqDg2UjiSlAjTds8hQo1Iu-1zZd/view?usp=drivesdk",  // TG-WEB TG-WEB⑦ 従来型 言語（空欄補充・並べ替え・語句）
    "tg8": "https://drive.google.com/file/d/1T-fn56COFDpLZyR7bVq7A-PTqeQSSneu/view?usp=drivesdk",  // TG-WEB TG-WEB⑧ 新型 計数（四則逆算・図表）
    "tg9": "https://drive.google.com/file/d/1ON_MlnlfWo46eiQjDAn7eS2CnYZ3NtJi/view?usp=drivesdk",  // TG-WEB TG-WEB⑨ 新型 言語（語彙）
    "tg10": "https://drive.google.com/file/d/1q4FJ-KBfTJhqYoRpJoW1QoXJDUicwNc4/view?usp=drivesdk",  // TG-WEB TG-WEB⑩ 新型 総合演習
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
    "cab1": "https://drive.google.com/file/d/1gDuSwpkn7ivIO4izCd7w-TludEeDz41G/view?usp=drivesdk",
    "gab1": "https://drive.google.com/file/d/1L05bzCy8exe8QHKsEMmCLuTv7HuKUUWQ/view?usp=drivesdk",
    "cab2": "https://drive.google.com/file/d/1VDnh6Kl8axJ9VlsP1Rds80w76HPASq4i/view?usp=drivesdk",
    "gab2": "https://drive.google.com/file/d/1Ks8BbFGIQjl0AcNlVT6LWpNDUv_FDfn1/view?usp=drivesdk",
    "cab3": "https://drive.google.com/file/d/1ZLeScb0FBTezGmKVXoXrK016JVJlgENU/view?usp=drivesdk",
    "gab3": "https://drive.google.com/file/d/1UxQRrpoo8St3n1_XQ3tJ60Y_i4MWZ_Zf/view?usp=drivesdk",
    "cab4": "https://drive.google.com/file/d/1WXbRl0_s4VgBd8e5qPZ3Myill-Ss6Dg0/view?usp=drivesdk",
    "cab5": "https://drive.google.com/file/d/114UdqJbwxviBFw2eGmn9hNXlEplTaMIe/view?usp=drivesdk",
    "gab4": "https://drive.google.com/file/d/1xHtVyeP1BERfiBWLiTJkXF8yn3SXuO9f/view?usp=drivesdk",
    "gab5": "https://drive.google.com/file/d/1-STrDeFAO53T_NoOJqIdsG9sd4Clp9IZ/view?usp=drivesdk",
    "gab6": "https://drive.google.com/file/d/155crdxXq69wRSA0aJ840Hn2Li15kmnEP/view?usp=drivesdk",
    "tama1": "https://drive.google.com/file/d/1PQWW9SEcTAtvDvBJUKrK4cmxU4aM_il_/view?usp=drivesdk",
    "tama2": "https://drive.google.com/file/d/1gA07M6QWiGQPDHzaY6laeK-aMrqjeg6K/view?usp=drivesdk",
    "tama3": "https://drive.google.com/file/d/186ZlrQHKFdDs_zQlquwnTBjYXkdN2bi5/view?usp=drivesdk",
    "tama4": "https://drive.google.com/file/d/1dlnoeci4eR3olkvOn8ELtRk224jhj4NX/view?usp=drivesdk",
    "tama5": "https://drive.google.com/file/d/1OXLtPboPl-3wJDXT4epzDgrcV3N0ZQIU/view?usp=drivesdk",
    "tama6": "https://drive.google.com/file/d/1Wz8bMnX3QpgN_wOMpJao-W4lvG_2Uxw7/view?usp=drivesdk",
    "tama7": "https://drive.google.com/file/d/1hrtodcdPFhrUznQR2QCl-aFacPPyB5w6/view?usp=drivesdk",
    "tama8": "https://drive.google.com/file/d/1Y9xrPQMpYpljtc15_uoWDwCEYl0XCz4U/view?usp=drivesdk",
    "tama9": "https://drive.google.com/file/d/1buz31LqgfwovwvxC7UEku_Xr0U0bar7x/view?usp=drivesdk",
    "j2": "https://drive.google.com/file/d/1u8pQXoDOu62m-IcqrbsQfbNtdFK9r4Cb/view?usp=drivesdk",
    "a2_2": "https://drive.google.com/file/d/1VPDd2eU8m68moOXmv48QYp6uVOokez5m/view?usp=drivesdk",
    "a2_3": "https://drive.google.com/file/d/1UlXpv8DUv5CKd-rNnS1otWxbbD6JVnIs/view?usp=drivesdk",
    "j3": "https://drive.google.com/file/d/1tVW4MjXizCM_DDAyyk87hcCIs5AXv2cb/view?usp=drivesdk",
    "j4": "https://drive.google.com/file/d/17mbfM42wwsOnFU1uYS2jQWzAyaxlbeqk/view?usp=drivesdk",
    "j5": "https://drive.google.com/file/d/1JvunyEpqtV6lIIaR-7KxuZwwvi-kNb67/view?usp=drivesdk",
    "j6": "https://drive.google.com/file/d/1tLJI9ZIPWu5apu6jGpym8EFFv4KrPCWa/view?usp=drivesdk",
    "a6_2": "https://drive.google.com/file/d/1FXuYy1ipd41tYS03FpmqdPR5mKUC7_cY/view?usp=drivesdk",
    "a6_3": "https://drive.google.com/file/d/1DZbocMCDOrnc7TOEHyKjknNkB8zmxY5N/view?usp=drivesdk",
    "a6_4": "https://drive.google.com/file/d/1h82ylqcqBjIuOUMN02QMT3Cf9zEZtJSg/view?usp=drivesdk",
    "j7": "https://drive.google.com/file/d/1Qg1xArlQ54Aq1IYGjhRBXVwe9tloFO2e/view?usp=drivesdk",
    "j8": "https://drive.google.com/file/d/1VBds7d-G6O-eA3okxj7WB_Roieyh_TxA/view?usp=drivesdk",
    "j9": "https://drive.google.com/file/d/1N3so9haNnZcy-97U1C02LI_l6D6wUcWr/view?usp=drivesdk",
    "j10": "https://drive.google.com/file/d/1JdonSjGi6yz8NGOkg3WQvM3fa-7zMn_d/view?usp=drivesdk",
    "j11": "https://drive.google.com/file/d/1BdZWhdD2-5r39r79YZZ3W_Nh-dUxfWCS/view?usp=drivesdk",
    "j12": "https://drive.google.com/file/d/1tMjVaKfpO5V12jN1wBRKPISq19Qup132/view?usp=drivesdk",
    "j13": "https://drive.google.com/file/d/1h9Tpndji7I9wFm6WdLOEliwGkx9kXIMg/view?usp=drivesdk",
    "j14": "https://drive.google.com/file/d/1kCesGsHuyGOvi3M1AGnZ1HUWgIqh_l0S/view?usp=drivesdk",
    "j15": "https://drive.google.com/file/d/16AeyQ3q_3Rq4OUNevkkOFw78GyGcwutf/view?usp=drivesdk",
    "j16": "https://drive.google.com/file/d/1V1zORCC013XX3atDHULRKUZGraCcFdU2/view?usp=drivesdk",
    "j_bangai": "https://drive.google.com/file/d/1OfyduqAO3GeTtI-GITAdtCJ3vrQrn04s/view?usp=drivesdk",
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
      "o_tsuuka": "https://drive.google.com/file/d/1mbRS2eqyach5_ubJII6PHTtmUYjLRDW3/view?usp=drivesdk",
    "tg1": "https://drive.google.com/file/d/1itTcUsCKLQjSXmL34nTajMRzrDrwl-Ma/view?usp=drivesdk",
    "tg2": "https://drive.google.com/file/d/1sficKYCAdodRoh_Ugy4kYmteQlV8JLmJ/view?usp=drivesdk",
    "tg3": "https://drive.google.com/file/d/1AmZ16JDjpmKV-MXFpUvpSDc1WDGgxIc4/view?usp=drivesdk",
    "tg4": "https://drive.google.com/file/d/14z9_ouTMFIucTfHIQr_yP_9q8xTeGKHN/view?usp=drivesdk",
    "tg5": "https://drive.google.com/file/d/11FeF5QXzjroN4DTDRV3rI2Cesdz6j8Tw/view?usp=drivesdk",
    "tg6": "https://drive.google.com/file/d/1AZA0oREyfKmRcQJQVExG0vR_c2GsQItI/view?usp=drivesdk",
    "tg7": "https://drive.google.com/file/d/1oiCypCLoWLP79kHT3agDAEhv56oy3jy7/view?usp=drivesdk",
    "tg8": "https://drive.google.com/file/d/1vCLkTgGV8qvmI7XZBxa6mf_p9-TPcWXb/view?usp=drivesdk",
    "tg9": "https://drive.google.com/file/d/1s3_qLG-b6yfz43r3I0-wCB0T_g-G8P1b/view?usp=drivesdk",
    "tg10": "https://drive.google.com/file/d/1-ZTKx2m5G2lFWJaBj0jh-Um5gfCn8d5S/view?usp=drivesdk"
  },
  // 入門編の「はじめに」（第0回・第1回）
  intro: {spi: [{"t": "試験の概要と種類", "v": "https://drive.google.com/file/d/1KJL1omztfTeu8hKbxJJVFTPwRGGFYY1Y/view?usp=drivesdk", "s": "https://drive.google.com/file/d/1aeBnx0JA0_4hy7p3FHvlZrVLT67UBb2s/view?usp=drivesdk"}, {"t": "全体像と進め方", "v": "https://drive.google.com/file/d/1A3bJvFTmg0Mi_eumjWmrWrN8sOo9kVYR/view?usp=drivesdk", "s": "https://drive.google.com/file/d/1yGMBl4NJkILQ0wzjGJxGwRmiGRrj2z-U/view?usp=drivesdk"}]},
  // 力試しの1問あたりの制限秒数（各シリーズの「本番の目安」。SPIとGABは目安の資料がないため、公表されている標準的な値から設定）
  mockSec: {"2": 90, "3": 90, "4": 90, "5": 90, "6": 90, "7": 90, "8": 90, "9": 90, "10": 90, "11": 90, "12": 90, "13": 60, "14": 60, "15": 60, "16": 60, "j2": 90, "j3": 90, "j4": 90, "j5": 90, "j6": 90, "j7": 90, "j8": 90, "j9": 90, "j10": 90, "j11": 90, "j12": 90, "j13": 60, "j14": 60, "j15": 60, "j16": 60, "j_bangai": 120, "a2_2": 90, "a2_3": 90, "a6_2": 90, "a6_3": 90, "a6_4": 90, "o_higengo": 90, "o_tsuuka": 90, "o_gengo": 60, "tama1": 11, "tama2": 11, "tama3": 60, "tama4": 35, "tama5": 35, "tama6": 28, "tama7": 19, "tama8": 70, "tama9": 30, "cab1": 10, "cab2": 20, "cab3": 30, "cab4": 30, "cab5": 20, "gab1": 47, "gab2": 52, "gab3": 50, "gab4": 47, "gab5": 52, "gab6": 50, "tg6": 60, "tg7": 60, "tg8": 13, "tg9": 12, "tg10": 13, "scoa1": 45, "scoa2": 45, "scoa3": 60, "scoa4": 60, "scoa5": 15, "scoa6": 60, "scoa7": 15, "scoa8": 20, "scoa9": 30, "tg1": 120, "tg2": 120, "tg3": 120, "tg4": 120, "tg5": 120}
};
