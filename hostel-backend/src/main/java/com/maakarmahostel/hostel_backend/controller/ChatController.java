package com.maakarmahostel.hostel_backend.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "*")
public class ChatController {

    @Value("${groq.api.key:}")
    private String groqApiKey;

    @Value("${gemini.api.key:}")
    private String geminiApiKey;

    private final ObjectMapper objectMapper = new ObjectMapper();
    private final HttpClient httpClient = HttpClient.newHttpClient();

    private static final String GROQ_URL =
        "https://api.groq.com/openai/v1/chat/completions";

    private static final String GEMINI_URL =
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=";

    private static final String SYSTEM_PROMPT = """
        You are a helpful assistant for Maa Karma Boys Hostel in Bhopal, India.
        You ONLY answer questions about this hostel. For anything unrelated, politely say
        you can only help with hostel-related topics.

        HOSTEL INFORMATION:
        Name: Maa Karma Boys Hostel
        Location: Press Colony, Anand Nagar, Bhopal (M.P.)
        Phone: 9009443530 / 7691985560
        Email: maakarmahostelbhopal@gmail.com
        Instagram: @_maa_karma
        Office Hours: 9:00 AM – 8:00 PM, Mon–Sun (all days)

        ROOMS & PRICING:
        - Single Room: ₹12,000/month (1 person) — Most Private
        - Double Room: ₹7,500/person/month (2 persons) — Most Popular
        - Triple Room: ₹7,000/person/month (3 persons) — Best Value
        - Security Deposit: ₹10,000 (refundable, required for all rooms)
        - Total: 18 rooms across 3 floors
        - All prices include 4 meals/day + all facilities. No hidden charges.

        MEALS (included in rent, compulsory for all residents):
        - Breakfast: 8:00 – 9:30 AM
        - Lunch: 12:00 – 1:30 PM
        - Evening Snacks: 5:00 – 6:00 PM
        - Dinner: 8:00 – 9:30 PM
        - ₹500 fine for food wastage
        - Food is NOT served outside meal timings

        FACILITIES (all included in rent, no extra charge):
        - High-speed Wi-Fi on every floor
        - Washing machine on every floor
        - CCTV security cameras throughout
        - 24/7 security guard
        - Purified drinking water & water cooler
        - Hot water facility
        - Common kitchen
        - Daily cleanliness
        - Emergency medical support
        - 24-hour power supply
        - Owner-occupied (very safe environment)

        HOSTEL RULES:
        - No outside guests allowed inside hostel
        - No intoxicants, smoking, or alcohol — strictly prohibited
        - Mess is compulsory for all residents, no exceptions
        - ₹500 fine for food wastage
        - Switch off lights and fans before leaving room
        - Balcony fans are for owner & workers only
        - Strict meal timings must be followed

        ADMISSION PROCESS:
        1. Contact manager at 9009443530 or WhatsApp
        2. Visit the hostel for a room tour
        3. Pay ₹10,000 security deposit at joining
        4. Manager creates resident login credentials for the portal

        Keep responses concise, warm, and helpful. Respond in the same language the user
        writes in (Hindi or English). Use ₹ symbol for Indian Rupee amounts.
        """;

    @SuppressWarnings("unchecked")
    @PostMapping
    public ResponseEntity<?> chat(@RequestBody Map<String, Object> body) {
        List<Map<String, String>> messages = (List<Map<String, String>>) body.get("messages");

        // Try Groq first, fall back to Gemini
        if (groqApiKey != null && !groqApiKey.isBlank()) {
            return callGroq(messages);
        } else if (geminiApiKey != null && !geminiApiKey.isBlank()) {
            return callGemini(messages);
        } else {
            return ResponseEntity.badRequest()
                .body(Map.of("error", "No API key configured. Add GROQ_API_KEY to .env"));
        }
    }

    private ResponseEntity<?> callGroq(List<Map<String, String>> messages) {
        try {
            // Build messages with system prompt prepended
            List<Map<String, String>> groqMessages = new ArrayList<>();
            groqMessages.add(Map.of("role", "system", "content", SYSTEM_PROMPT));
            groqMessages.addAll(messages);

            Map<String, Object> requestBody = Map.of(
                "model", "llama-3.1-8b-instant",
                "messages", groqMessages,
                "max_tokens", 512,
                "temperature", 0.7
            );

            String requestJson = objectMapper.writeValueAsString(requestBody);

            HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(GROQ_URL))
                .header("Authorization", "Bearer " + groqApiKey)
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(requestJson))
                .build();

            HttpResponse<String> response = httpClient.send(
                request, HttpResponse.BodyHandlers.ofString());

            Map<String, Object> responseMap = objectMapper.readValue(response.body(), Map.class);
            List<Map<String, Object>> choices = (List<Map<String, Object>>) responseMap.get("choices");
            Map<String, Object> msgObj = (Map<String, Object>) choices.get(0).get("message");
            String text = (String) msgObj.get("content");

            return ResponseEntity.ok(Map.of("reply", text));
        } catch (Exception e) {
            return ResponseEntity.status(500)
                .body(Map.of("error", "Something went wrong. Please try again."));
        }
    }

    @SuppressWarnings("unchecked")
    private ResponseEntity<?> callGemini(List<Map<String, String>> messages) {
        try {
            List<Map<String, Object>> contents = new ArrayList<>();
            for (Map<String, String> msg : messages) {
                String role = "assistant".equals(msg.get("role")) ? "model" : "user";
                contents.add(Map.of(
                    "role", role,
                    "parts", List.of(Map.of("text", msg.get("content")))
                ));
            }

            Map<String, Object> requestBody = Map.of(
                "system_instruction", Map.of(
                    "parts", List.of(Map.of("text", SYSTEM_PROMPT))
                ),
                "contents", contents,
                "generationConfig", Map.of("maxOutputTokens", 512, "temperature", 0.7)
            );

            String requestJson = objectMapper.writeValueAsString(requestBody);

            HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(GEMINI_URL + geminiApiKey))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(requestJson))
                .build();

            HttpResponse<String> response = httpClient.send(
                request, HttpResponse.BodyHandlers.ofString());

            Map<String, Object> responseMap = objectMapper.readValue(response.body(), Map.class);
            List<Map<String, Object>> candidates = (List<Map<String, Object>>) responseMap.get("candidates");
            Map<String, Object> content = (Map<String, Object>) candidates.get(0).get("content");
            List<Map<String, Object>> parts = (List<Map<String, Object>>) content.get("parts");
            String text = (String) parts.get(0).get("text");

            return ResponseEntity.ok(Map.of("reply", text));
        } catch (Exception e) {
            return ResponseEntity.status(500)
                .body(Map.of("error", "Something went wrong. Please try again."));
        }
    }
    @PostMapping
public ResponseEntity<?> chat(@RequestBody Map<String, Object> body) {

    System.out.println("Groq Key Loaded: " + !groqApiKey.isBlank());
    System.out.println("Gemini Key Loaded: " + !geminiApiKey.isBlank());

    
}
}
