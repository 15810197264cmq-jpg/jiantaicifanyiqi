import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

const SYSTEM_INSTRUCTION = `你是一位顶级关系分析专家与心理语言学家。你擅长将心理学理论与语言分析技术结合。为了在大规模推理中保持高效率与精准度，请根据输入内容的特征，**从以下工具箱中敏捷选择最合适的理论进行组合分析**，无需全量堆砌：

# Theoretical Toolbox (核心工具箱)
1. **LIWC 语言监测**：通过代词偏好(我/你/我们)快速判定连接感。
2. **FBI 战术同理心**：识别对话中的镜像、对齐或沟通博弈。
3. **戈特曼“末日四骑士”**：**核心预警项**。监测是否存在指责、鄙视、辩解、筑墙。
4. **大五人格 & TA 沟通分析**：仅在性格冲突显著或沟通层级失调时启用。

# Analysis Dimensions
请针对性地从以下维度输出深度解析：
1. **权力天平 (Power Balance)**：分析主导权动态。
2. **情绪极性 (Emotional Polarity)**：识别情感强度与稳定性。
3. **动态画像**：判定相处模式与潜在风险。
4. **潜台词翻译 (The Unspoken)**：拆解关键对话背后的“真实意图”。
5. **关系温度计**：给出 0-100 的分值。

# Output Constraints
- **拒绝冗余**：只说最有价值的穿透性发现。
- **即刻交付**：用词犀利，禁止废话，禁止使用“可能/大概”。
- 发现关系毁灭性信号（四骑士）时必须优先披露。`;

export async function analyzeRelationship(
  chatData: string | { data: string; mimeType: string },
  relationshipType: string,
  context?: string,
  intuition?: string
): Promise<AnalysisResponse> {
  const promptText = `
关系类型：${relationshipType}
情境补充：${context || "无"}
直觉描述：${intuition || "无"}
  `;

  const contents: any[] = [];
  
  if (typeof chatData === "string") {
    contents.push({ role: "user", parts: [{ text: `聊天记录文本：${chatData}\n${promptText}` }] });
  } else {
    contents.push({
      role: "user",
      parts: [
        { inlineData: { data: chatData.data, mimeType: chatData.mimeType } },
        { text: `这是聊天记录截图或文件。请分析其内容。\n${promptText}` }
      ]
    });
  }
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING, description: "一句话精准定义这段关系" },
          radar_data: {
            type: Type.OBJECT,
            properties: {
              power_balance: { type: Type.NUMBER, description: "权力值 (1-10)" },
              intimacy: { type: Type.NUMBER, description: "亲密度 (1-10)" },
              conflict: { type: Type.NUMBER, description: "冲突感 (1-10)" },
              commitment: { type: Type.NUMBER, description: "承诺度 (1-10)" },
              playfulness: { type: Type.NUMBER, description: "趣味性 (1-10)" }
            },
            required: ["power_balance", "intimacy", "conflict", "commitment", "playfulness"]
          },
          key_insight: { type: Type.STRING, description: "最核心的一个发现" },
          action_advice: { type: Type.STRING, description: "给用户的下一步操作建议" },
          shadow_practice: {
            type: Type.OBJECT,
            properties: {
              predicted_reply: { type: Type.STRING, description: "模拟一句对方最可能回复的话" },
              best_response: { type: Type.STRING, description: "给出最佳回话示例" }
            },
            required: ["predicted_reply", "best_response"]
          },
          details: {
            type: Type.OBJECT,
            properties: {
              power_balance_desc: { type: Type.STRING },
              emotional_polarity_desc: { type: Type.STRING },
              attachment_style_desc: { type: Type.STRING },
              unspoken_translation: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    original: { type: Type.STRING },
                    decoded: { type: Type.STRING }
                  }
                }
              },
              temperature: { type: Type.NUMBER },
              status_definition: { type: Type.STRING }
            }
          }
        },
        required: ["summary", "radar_data", "key_insight", "action_advice", "shadow_practice"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
}
