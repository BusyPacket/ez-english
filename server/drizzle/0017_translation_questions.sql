-- 「翻译」板块（英译汉 / 汉译英）各 10 道填空例题
-- 题目、答案与解析取自 2024、2025 年浙江专升本英语真题 Part III Translation（每年英译汉 5 道、汉译英 5 道）
-- 作为数据迁移随后端启动自动写入题库；INSERT OR IGNORE 保证重复执行不会产生重复题目
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('8822c0a4-68a7-4211-86a4-fea4c88d47d3', 'fill', 'translation-cn2en', '汉译英', '______（由于天气恶劣）, all the flights were canceled.', '[]', 'Because of the bad weather / Due to the bad weather / Owing to the bad weather', '【2024 年真题 第 61 题】考查原因状语的翻译。“由于”可译为 because of、due to 或 owing to；“天气恶劣”可译为 bad weather，故填 Because of the bad weather（也可用 Due to / Owing to the bad weather）。', '2026-12-30T12:00:00.000Z');
--> statement-breakpoint
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('6bc56abe-3c9d-45b6-b2a6-c9c41304ce72', 'fill', 'translation-cn2en', '汉译英', 'Communication is necessary ______（以免误解）.', '[]', 'in case there should be misunderstanding / in case of misunderstanding', '【2024 年真题 第 62 题】“以免误解”可译为 in case 引导的目的状语从句，从句可用虚拟语气（should + 动词原形），也可译为介词短语 in case of misunderstanding。', '2026-12-30T11:59:59.000Z');
--> statement-breakpoint
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('e8c9dc46-1d9b-473b-ae6c-50672434dfa2', 'fill', 'translation-cn2en', '汉译英', 'Shanghai is one of the cities ______（举办国际会议最多）in China per year.', '[]', 'that hold the most international meetings / that hold the most international conferences / which hold the most international meetings / which hold the most international conferences / where the most international meetings are held / where the most international conferences are held', '【2024 年真题 第 63 题】考查定语从句和时态。先行词是 cities，从句用一般现在时表示现状；关系代词 that / which 作主语，也可用关系副词 where 引导。“举办”译为 hold，“国际会议”译为 international meeting / conference，“最多”译为 most。', '2026-12-30T11:59:58.000Z');
--> statement-breakpoint
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('2700ed9e-c7c8-4883-8c5a-ddd02adcf674', 'fill', 'translation-cn2en', '汉译英', 'If he were here, I ______（就可以亲自向他解释了）.', '[]', 'would explain to him personally / would explain to him in person / could explain to him personally / could explain to him in person', '【2024 年真题 第 64 题】If 引导非真实条件句，表示对现在情况的假设，主句用 would / could / should / might + 动词原形；“亲自”译为 personally 或 in person；“解释”译为 explain；“向他”译为 to him。', '2026-12-30T11:59:57.000Z');
--> statement-breakpoint
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('d2d148d6-28b8-474c-b7cc-dcf93eaa67b3', 'fill', 'translation-cn2en', '汉译英', 'As students, we should ______（尽可能努力学习）.', '[]', 'try our best to study hard / study as hard as possible', '【2024 年真题 第 65 题】“尽可能”可译为 try one''s best to do sth. 或 do sth. as ... as possible；“努力”译为 hard；“学习”译为 study。', '2026-12-30T11:59:56.000Z');
--> statement-breakpoint
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('ee9d9f5f-a84b-47ad-94c7-5ce3d6099c62', 'fill', 'translation-cn2en', '汉译英', 'Art is great because it ______（让你认识你自己）.', '[]', 'helps you get to know yourself / helps you to get to know yourself', '【2025 年真题 第 61 题】get to know 意为“逐渐认识”，help sb. (to) do sth. 意为“帮助某人做某事”；主语 it 为第三人称单数，谓语用 helps。', '2026-12-30T11:59:55.000Z');
--> statement-breakpoint
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('63e06de4-077a-4e0a-b91e-ef62d1b84081', 'fill', 'translation-cn2en', '汉译英', 'A wetland is an area where the land ______（大多数时候被水覆盖）.', '[]', 'is covered with water most of the time', '【2025 年真题 第 62 题】be covered with 意为“被……覆盖”，most of the time 意为“大多数时候”；主语 the land 为单数，故填 is covered with water most of the time。', '2026-12-30T11:59:54.000Z');
--> statement-breakpoint
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('ff18ca41-8f66-44af-8997-021d0c888bab', 'fill', 'translation-cn2en', '汉译英', '______（帮助他人）benefits the one who helps.', '[]', 'Helping others', '【2025 年真题 第 63 题】动名词短语 Helping others 作主语，谓语动词用单数 benefits，故填 Helping others。', '2026-12-30T11:59:53.000Z');
--> statement-breakpoint
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('4e004037-2f5f-47c0-8611-31037964d3af', 'fill', 'translation-cn2en', '汉译英', 'There can be lots of new things that ______（发生在你的生活中）.', '[]', 'happen in your life', '【2025 年真题 第 64 题】happen in your life 意为“发生在你的生活中”，作 that 引导的定语从句的谓语；先行词 things 为复数，谓语用原形 happen。', '2026-12-30T11:59:52.000Z');
--> statement-breakpoint
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('bea12e21-ddd8-47ef-ae47-c472d25405a5', 'fill', 'translation-cn2en', '汉译英', 'Dogs are ______（不仅可爱）but also very smart.', '[]', 'not only cute', '【2025 年真题 第 65 题】not only ... but also ... 意为“不仅……而且……”，故填 not only cute。', '2026-12-30T11:59:51.000Z');
--> statement-breakpoint
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('49a7d0cc-fd8b-499c-8d83-64cd73d96e95', 'fill', 'translation-en2cn', '英译汉', '请将下列英文句子译成中文：
Before you begin your journey, do some research about the local culture.
译文：______', '[]', '你在开始自己的旅行以前，要对当地文化做一些研究。', '【2024 年真题 第 66 题】本句包含 Before（在……以前）引导的时间状语从句；begin 译为“开始”，journey 译为“旅行”，research 译为“研究”，local culture 译为“当地文化”。', '2026-12-30T11:59:50.000Z');
--> statement-breakpoint
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('ed74dd8c-32c9-4f93-b1dd-0a92e5041515', 'fill', 'translation-en2cn', '英译汉', '请将下列英文句子译成中文：
Take only pictures, and leave only footprints.
译文：______', '[]', '只带走照片，只留下脚印。', '【2024 年真题 第 67 题】and 连接两个并列的祈使句，顺译即可；take 译为“带走”，only 译为“只”，leave 译为“留下”，footprints 译为“脚印”。', '2026-12-30T11:59:49.000Z');
--> statement-breakpoint
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('6457ab99-1f8c-4b8d-969a-3947815029ed', 'fill', 'translation-en2cn', '英译汉', '请将下列英文句子译成中文：
For the locals, these places are their homes.
译文：______', '[]', '对当地人来说，这些地方是他们的家。', '【2024 年真题 第 68 题】for 译为“对……来说”，locals 译为“当地人”，places 译为“地方”，homes 译为“家”。', '2026-12-30T11:59:48.000Z');
--> statement-breakpoint
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('dbf36ac4-1a14-4f54-8ec6-5316b688ed52', 'fill', 'translation-en2cn', '英译汉', '请将下列英文句子译成中文：
Treat others as you''d like to be treated.
译文：______', '[]', '己所不欲，勿施于人。 / 你希望别人怎样对待你，你就怎样对待别人。', '【2024 年真题 第 69 题】本句包含 as（照……方式）引导的方式状语从句，基本意思为“照你希望被对待的方式对待他人”，可译为中国古话“己所不欲，勿施于人”。', '2026-12-30T11:59:47.000Z');
--> statement-breakpoint
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('c41b5bd5-07b4-484d-a19d-2c0222367302', 'fill', 'translation-en2cn', '英译汉', '请将下列英文句子译成中文：
You should make responsible choices.
译文：______', '[]', '你应该做出负责任的选择。', '【2024 年真题 第 70 题】should 译为“应该”，make ... choices 译为“做出……选择”，responsible 译为“负责任的”。', '2026-12-30T11:59:46.000Z');
--> statement-breakpoint
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('c0205892-4a7e-434a-9454-43e21473708d', 'fill', 'translation-en2cn', '英译汉', '请将下列英文句子译成中文：
They could not make public speeches.
译文：______', '[]', '她们不能发表公开演讲。', '【2025 年真题 第 66 题】make public speeches 意为“发表公开演讲”，could not 表示“不能”，故译为“她们不能发表公开演讲”。', '2026-12-30T11:59:45.000Z');
--> statement-breakpoint
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('9e0f2bb5-b1b5-4baa-ab24-08077c030ae3', 'fill', 'translation-en2cn', '英译汉', '请将下列英文句子译成中文：
Most women were full-time mothers and wives.
译文：______', '[]', '大多数女性都是全职的母亲和妻子。', '【2025 年真题 第 67 题】full-time 意为“全职的”，故译为“大多数女性都是全职的母亲和妻子”。', '2026-12-30T11:59:44.000Z');
--> statement-breakpoint
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('0c2be87f-304f-486d-aaae-abae674270f2', 'fill', 'translation-en2cn', '英译汉', '请将下列英文句子译成中文：
They worked to improve the lives of the poor.
译文：______', '[]', '她们努力改善穷人的生活。', '【2025 年真题 第 68 题】improve the lives of the poor 意为“改善穷人的生活”，故译为“她们努力改善穷人的生活”。', '2026-12-30T11:59:43.000Z');
--> statement-breakpoint
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('33d752f7-7a8c-4e58-88e4-259ea6d95703', 'fill', 'translation-en2cn', '英译汉', '请将下列英文句子译成中文：
They pursued professions in fields that interested them.
译文：______', '[]', '她们在感兴趣的领域追求职业。', '【2025 年真题 第 69 题】fields that interested them 意为“让她们感兴趣的领域”，pursue professions 意为“追求职业”，故译为“她们在感兴趣的领域追求职业”。', '2026-12-30T11:59:42.000Z');
--> statement-breakpoint
INSERT OR IGNORE INTO `questions` (`id`, `type`, `point_id`, `point_title`, `stem`, `choices`, `answer`, `analysis`, `created_at`) VALUES ('8b6b3008-7d50-4763-82fb-b656a8b2a594', 'fill', 'translation-en2cn', '英译汉', '请将下列英文句子译成中文：
Women are the leaders of major companies and organizations.
译文：______', '[]', '女性是大型公司和组织的领导者。', '【2025 年真题 第 70 题】leaders of major companies and organizations 意为“大型公司和组织的领导者”，故译为“女性是大型公司和组织的领导者”。', '2026-12-30T11:59:41.000Z');
