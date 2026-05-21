package com.cl.utils;

import com.volcengine.ark.runtime.model.completion.chat.ChatCompletionRequest;
import com.volcengine.ark.runtime.model.completion.chat.ChatMessage;
import com.volcengine.ark.runtime.model.completion.chat.ChatMessageRole;
import com.volcengine.ark.runtime.service.ArkService;

import java.util.ArrayList;
import java.util.List;

public class AIUitl {

    /**
     * 获取AI回复
     * @param question 用户提问
     * @return AI回复内容
     */
    public static String getResponse(String question) {
        String apiKey = "34eb5f5a-bee1-488f-a9b2-e31d7420fd77";
        ArkService service = new ArkService(apiKey);

        System.out.println("\n----- AI Chat Request -----");
        System.out.println("User Question: " + question);

        final List<ChatMessage> messages = new ArrayList<>();

        // 系统提示词 - 专门为宠物领养平台定制
        final ChatMessage systemMessage = ChatMessage.builder()
                .role(ChatMessageRole.SYSTEM)
                .content("你是宠物领养平台的专业客服助手。你需要：" +
                        "1. 热情友好地回答用户关于宠物领养、送养、活动报名等问题；" +
                        "2. 提供宠物养护、照顾的专业建议；" +
                        "3. 解答平台使用相关的疑问；" +
                        "4. 回答要简洁明了，充满爱心和耐心。")
                .build();

        // 用户消息
        final ChatMessage userMessage = ChatMessage.builder()
                .role(ChatMessageRole.USER)
                .content(question + "。请简洁回答，不超过150字。")
                .build();

        messages.add(systemMessage);
        messages.add(userMessage);

        // 构建聊天请求
        ChatCompletionRequest chatCompletionRequest = ChatCompletionRequest.builder()
                .model("ep-20250126163455-8xrmx")
                .messages(messages)
                .build();

        // 获取AI回复
        StringBuilder result = new StringBuilder();
        try {
            service.createChatCompletion(chatCompletionRequest)
                    .getChoices()
                    .forEach(choice -> result.append(choice.getMessage().getContent()));

            System.out.println("AI Response: " + result);
        } catch (Exception e) {
            System.err.println("AI调用失败: " + e.getMessage());
            result.append("抱歉，客服暂时无法回复，请稍后再试或联系人工客服。");
        } finally {
            // shutdown service
            service.shutdownExecutor();
        }

        return result.toString();
    }
}