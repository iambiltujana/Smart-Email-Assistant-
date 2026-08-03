package com.email.writer;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;


@Service
public class EmailGeneratorService {

    private final WebClient webClient;
    private final String apiKey;
    private final EmailHistoryRepository historyRepo;

    public EmailGeneratorService(WebClient.Builder webClientBuilder,
                                 @Value("${gemini.api.url}") String baseUrl,
                                 @Value("${gemini.api.key}") String geminiApiKey,
                                 EmailHistoryRepository historyRepo) {
        this.apiKey = geminiApiKey;
        this.webClient = webClientBuilder.baseUrl(baseUrl).build();
        this.historyRepo = historyRepo;
    }

    public String generateEmailReply(EmailRequest emailRequest) {
        String prompt = buildPrompt(emailRequest);
        String response = callGemini(prompt);
        String result = extractResponseContent(response);

        saveHistory("Reply", "Reply Generator", emailRequest.getTone(), result);
        return result;
    }

    private String extractResponseContent(String response) {
        try {
            ObjectMapper mapper = new ObjectMapper();
            JsonNode root = mapper.readTree(response);
            return root.path("candidates")
                    .get(0)
                    .path("content")
                    .path("parts")
                    .get(0)
                    .path("text")
                    .asText();
        } catch (JsonProcessingException e) {
            throw new RuntimeException(e);
        }
    }

    private String buildPrompt(EmailRequest emailRequest) {
        StringBuilder prompt = new StringBuilder();
        prompt.append("Generate a professional email reply for the following email. Return only the email body do not include a subject line:");
        if (emailRequest.getTone() != null && !emailRequest.getTone().isEmpty()){
            prompt.append("Use a ").append(emailRequest.getTone()).append(" tone. ");
        }
        prompt.append("Original Email: \n").append(emailRequest.getEmailContent());
        return prompt.toString();
    }

    public String generateEmail(EmailComposeRequest req) {
        String prompt = buildComposePrompt(req);
        String response = callGemini(prompt);
        String result = extractResponseContent(response);

        saveHistory(req.getPurpose(), "Email Generator", req.getTone(), result);
        return result;
    }

    private String callGemini(String prompt) {
        String requestBody = String.format("""
            {
                "contents": [
                  { "parts": [ { "text": "%s" } ] }
                ]
              }
            """, prompt.replace("\"", "\\\"").replace("\n", "\\n"));

        return webClient.post()
                .uri(uriBuilder -> uriBuilder
                        .path("/v1beta/models/gemini-2.5-flash:generateContent")
                        .build())
                .header("x-goog-api-key", apiKey)
                .header("Content-Type", "application/json")
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(String.class)
                .block();
    }

    private String buildComposePrompt(EmailComposeRequest req) {
        StringBuilder prompt = new StringBuilder();
        prompt.append("Write a professional email based on the following purpose. Include a subject line. ");
        if (req.getTone() != null && !req.getTone().isEmpty()) {
            prompt.append("Use a ").append(req.getTone()).append(" tone. ");
        }
        if (req.getWordLimit() != null && !req.getWordLimit().isEmpty()) {
            prompt.append("Keep it under ").append(req.getWordLimit()).append(" words. ");
        }
        prompt.append("Purpose: ").append(req.getPurpose());
        return prompt.toString();
    }

    private void saveHistory(String title, String type, String tone, String content) {
        EmailHistory entry = new EmailHistory();
        entry.setTitle(title);
        entry.setType(type);
        entry.setTone(tone);
        entry.setContent(content);
        entry.setSubtitle(content.length() > 80 ? content.substring(0, 80) + "..." : content);
        historyRepo.save(entry);
    }


}



