import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const MODEL_FAST = 'gemini-2.5-flash';

/**
 * Generates "Flawed" code for the student to fix.
 * This simulates the "Pre-set Defect" feature.
 */
export const generateFlawedCode = async (taskDescription: string, defectType: string): Promise<string> => {
  if (!apiKey) return "# 缺少 API Key。请配置 API Key 以生成代码。";

  try {
    const prompt = `
      扮演一位编程导师。请为以下任务编写 Python 代码： "${taskDescription}"。
      
      【关键指令】：请故意在代码中引入一个与 "${defectType}" 相关的逻辑错误或特定 Bug。
      代码在语法上应该是正确的，但由于这个逻辑错误，无法产生正确的结果。
      
      请在代码中添加【中文注释】，这些注释应该含糊地暗示代码“应该”做什么，但不要直接指出错误所在。
      
      只返回代码块，不要包含 Markdown 格式标记。
    `;

    const response = await ai.models.generateContent({
      model: MODEL_FAST,
      contents: prompt,
    });

    // Strip markdown backticks if present
    let code = response.text || "";
    code = code.replace(/```python/g, '').replace(/```/g, '').trim();
    return code;
  } catch (error) {
    console.error("Gemini Error:", error);
    return `# 生成代码时出错。 \n# 任务: ${taskDescription}\n# 预设缺陷: ${defectType}`;
  }
};

/**
 * Handles chat interaction for the Q&A interface.
 * It takes the conversation history and generates a helpful, Socratic response.
 */
export const getAIChatResponse = async (
  history: ChatMessage[],
  newMessage: string,
  taskContext: { title: string; concept: string }
): Promise<string> => {
  if (!apiKey) return "API Key 未配置，无法连接 AI 导师。";

  try {
    const systemInstruction = `
      你是一位友善、耐心的计算机科学导师。
      学生正在进行编程任务："${taskContext.title}"。
      本任务的核心考察概念是："${taskContext.concept}"。
      
      请遵循以下原则：
      1. 用【中文】回答。
      2. 采用苏格拉底式教学法：不要直接给出修复后的代码或直接告诉答案。
      3. 通过提问、提示或类比来引导学生自己发现错误。
      4. 如果学生感到沮丧，可以提供稍微具体一点的线索，但仍要保留思考空间。
      5. 你的回复应当简短精炼，适合在聊天窗口阅读。
    `;

    // Convert history to Gemini format
    const contents = history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    // Add new user message
    contents.push({
      role: 'user',
      parts: [{ text: newMessage }]
    });

    const response = await ai.models.generateContent({
      model: MODEL_FAST,
      contents: contents,
      config: {
        systemInstruction: systemInstruction
      }
    });

    return response.text || "抱歉，我没有理解你的问题，请换个说法试试。";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "AI 服务暂时不可用，请稍后再试。";
  }
};