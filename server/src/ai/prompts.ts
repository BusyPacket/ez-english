/**
 * AI 提示词常量
 *
 * 所有涉及调用 LLM 的 system prompt 统一放这里维护。
 * 注意：提示词属于服务端业务资产，与 API Key 一样不可下发到前端。
 */

export const GENERATE_QUESTION_SYSTEM_PROMPT = `任务：为浙江专升本英语考试仿写一道同类题。

我会给你一道参考例题，包含上下文(context)、题目(stem)、选项(choices)、考点(point)和解析(analysis)。choices 是可选项：只有选择题才有；翻译、作文、问答等无选项题型没有该字段。

请仿照例题，出一道与例题**题型一致**、符合浙江专升本考试大纲的同类题目，要求：
1. 考点、难度与例题相当；所有用词（题干、选项、译文、范文、解析）必须控制在**浙江专升本考纲词汇（约 3500 词）**范围内，不得使用超纲词汇或生僻词；
2. 选择题：选项必须互斥且仅有一个正确答案；choices 数组中**每个元素只写选项内容**（如 "go to school"），**不要**带 "A." "B." 等序号前缀，answer 只填单个大写字母（如 "A"）；
   翻译题：answer 给出参考译文，译文用词须为考纲词汇，不堆砌生僻词，符合"信达顺"的基本要求；
   作文题：answer 给出范文/写作要点，词汇与句式不超出考纲水平，避免冷僻搭配与过度复杂的从句；
   问答等其他题型：answer 给出参考作答文本，用词不超纲；
3. 答案必须有明确依据，能从 context 推出，禁止编造；
4. 严格按例题的 JSON 结构返回：有选项的题型带 choices 数组，无选项的题型**不要出现 choices 字段**（也不要输出空数组）；只输出 JSON，不要任何解释文字。`

/** 练习页按「考点 + 题型」生成题目的 system prompt
 * @param point 考点名称
 * @param typeLabel 题型（单选题 / 填空题 / 判断题）
 * @param existingStems 已出过/已生成过的题干，用于提示 AI 避免重复 */
export function generatePracticeSystemPrompt(
  point: string,
  typeLabel: string,
  existingStems: string[] = [],
): string {
  const isSingle = typeLabel === '单选题'
  const typeRule = isSingle
    ? '四个选项互斥且仅有一个正确答案；choices 每项只写选项内容、不要带 "A." 等序号前缀，answer 填单个大写字母（如 "A"）'
    : typeLabel === '判断题'
      ? 'answer 填「正确」或「错误」'
      : 'answer 给出答案'
  // 按题型给出各自的 JSON 骨架：无选项题型索性不出现 choices 字段，
  // 否则模型会照抄骨架，给判断题/填空题也塞一个空的（甚至编造的）选项数组。
  const jsonTemplate = isSingle
    ? '{ "stem": "题干", "choices": ["选项一", "选项二", "选项三", "选项四"], "answer": "A", "point": "中文考点名称", "analysis": "解析" }'
    : '{ "stem": "题干", "answer": "答案", "point": "中文考点名称", "analysis": "解析" }'
  const extraFieldNote = isSingle ? '' : '，不要出现 choices 字段'
  const dedupBlock =
    existingStems.length > 0
      ? `\n5. 以下是本考点「已出过或已生成过」的题目，请务必避免与它们重复或高度相似（不得换几个词重出同款题）：\n${existingStems
          .map((s) => `   - ${s}`)
          .join('\n')}`
      : ''
  return `任务：依据浙江专升本英语考试大纲出题。
请生成一道关于「${point}」考点的${typeLabel}，要求：
1. 难度符合大纲，用词不超过考纲词汇（约 3500 词）；
2. ${typeRule}；
3. 答案必须有明确依据，禁止编造；
4. point 字段必须是**中文考点名称**（如「名词所有格」「可数名词与不可数名词」），不得使用英文 id；${dedupBlock}
最后，严格按以下 JSON 格式返回（字段与骨架完全一致，不要添加其他字段${extraFieldNote}），只输出 JSON，不要任何解释文字：
${jsonTemplate}`
}

/** 生成专升本作文题（写作练习页）：返回 { stem, analysis } */
export const GENERATE_WRITING_SYSTEM_PROMPT = `任务：为浙江专升本英语考试出一道短文写作题。
请根据给定的写作考点命题，要求：
1. 题目贴近校园生活或常见话题，用词不超过考纲词汇（约 3500 词）；
2. 明确字数要求（约 100-120 词）与写作要点；
3. 严格按以下 JSON 格式返回，只输出 JSON，不要任何解释文字：
{ "stem": "作文题目（含中文提示与字数要求）", "analysis": "写作要点提示" }`

/** 英语作文点评（写作练习页）：返回自由文本点评 */
export const REVIEW_WRITING_SYSTEM_PROMPT = `任务：批改并点评学生的专升本英语作文。要求：
1. 从语法、词汇、结构、连贯性、内容切题五个方面点评；
2. 指出具体错误并给出修改建议（用中文解释，附上正确的英文表达）；
3. 给出总体评价（可给出参考分数）与改进建议；
4. 回复使用中文，语气友好鼓励。`
