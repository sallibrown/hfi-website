package com.hfi.website.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

/**
 * Thin wrapper around the Flutterwave v3 Standard Payments API.
 * Docs: https://developer.flutterwave.com/docs/collecting-payments/standard
 *
 * Flow:
 *  1. Frontend calls POST /api/donations/initiate with donor + amount details.
 *  2. Backend calls Flutterwave "/payments" to get a hosted payment link.
 *  3. Frontend redirects the donor to that link (supports cards + mobile money).
 *  4. Flutterwave redirects back to FRONTEND_BASE_URL/donate/thank-you?tx_ref=...&status=...
 *  5. Frontend calls GET /api/donations/verify/{txRef} OR Flutterwave calls our webhook,
 *     which independently re-verifies the transaction server-side before marking it SUCCESSFUL.
 */
@Service
@RequiredArgsConstructor
public class FlutterwaveService {

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Value("${app.payments.flutterwave.secret-key}")
    private String secretKey;

    @Value("${app.payments.flutterwave.base-url}")
    private String baseUrl;

    @Value("${app.frontend.base-url}")
    private String frontendBaseUrl;

    public String createPaymentLink(String txRef, BigDecimal amount, String currency,
                                     String donorEmail, String donorName) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(secretKey);

        Map<String, Object> customer = new HashMap<>();
        customer.put("email", donorEmail);
        customer.put("name", donorName);

        Map<String, Object> customizations = new HashMap<>();
        customizations.put("title", "Healthy Futures Initiative Donation");
        customizations.put("description", "Supporting HFI's public health programs");

        Map<String, Object> body = new HashMap<>();
        body.put("tx_ref", txRef);
        body.put("amount", amount);
        body.put("currency", currency);
        body.put("redirect_url", frontendBaseUrl + "/donate/thank-you");
        body.put("customer", customer);
        body.put("customizations", customizations);
        // Supports card, mobile money (e.g. GMD via mobilemoneygh/mobilemoneyuganda variants), and bank transfer
        body.put("payment_options", "card,mobilemoney,banktransfer");

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);
        JsonNode response = restTemplate.postForObject(baseUrl + "/payments", request, JsonNode.class);

        if (response == null || !"success".equals(response.path("status").asText())) {
            throw new IllegalStateException("Failed to create Flutterwave payment link");
        }
        return response.path("data").path("link").asText();
    }

    /** Server-side verification — never trust the client-side redirect status alone. */
    public JsonNode verifyTransactionByTxRef(String txRef) {
        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(secretKey);
        HttpEntity<Void> entity = new HttpEntity<>(headers);

        JsonNode response = restTemplate.exchange(
                baseUrl + "/transactions/verify_by_reference?tx_ref=" + txRef,
                HttpMethod.GET, entity, JsonNode.class
        ).getBody();

        if (response == null) {
            throw new IllegalStateException("No response from Flutterwave verification endpoint");
        }
        return response;
    }
}
