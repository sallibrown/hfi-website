package com.hfi.website.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.RestTemplate;

import java.math.BigDecimal;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class FlutterwaveServiceTest {

    private FlutterwaveService service;
    private RestTemplate restTemplate;

    @BeforeEach
    void setUp() throws Exception {
        service = new FlutterwaveService();
        restTemplate = mock(RestTemplate.class);

        var field = FlutterwaveService.class.getDeclaredField("restTemplate");
        field.setAccessible(true);
        field.set(service, restTemplate);

        var secretField = FlutterwaveService.class.getDeclaredField("secretKey");
        secretField.setAccessible(true);
        secretField.set(service, "secret");

        var baseUrlField = FlutterwaveService.class.getDeclaredField("baseUrl");
        baseUrlField.setAccessible(true);
        baseUrlField.set(service, "https://example.test");

        var frontendField = FlutterwaveService.class.getDeclaredField("frontendBaseUrl");
        frontendField.setAccessible(true);
        frontendField.set(service, "https://frontend.test");
    }

    @Test
    void createPaymentLink_returnsLinkWhenFlutterwaveRespondsSuccessfully() throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        JsonNode response = mapper.readTree("{\"status\":\"success\",\"data\":{\"link\":\"https://pay.test/link\"}}");
        when(restTemplate.postForObject(any(String.class), any(HttpEntity.class), eq(JsonNode.class)))
                .thenReturn(response);

        String link = service.createPaymentLink("tx-123", new BigDecimal("50.00"), "USD", "donor@example.com", "Donor");

        assertEquals("https://pay.test/link", link);
        verify(restTemplate).postForObject(any(String.class), any(HttpEntity.class), eq(JsonNode.class));
    }

    @Test
    void createPaymentLink_throwsWhenFlutterwaveResponseIsNotSuccessful() throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        JsonNode response = mapper.readTree("{\"status\":\"failed\"}");
        when(restTemplate.postForObject(any(String.class), any(HttpEntity.class), eq(JsonNode.class)))
                .thenReturn(response);

        IllegalStateException ex = assertThrows(IllegalStateException.class,
                () -> service.createPaymentLink("tx-123", new BigDecimal("50.00"), "USD", "donor@example.com", "Donor"));

        assertTrue(ex.getMessage().contains("Failed to create Flutterwave payment link"));
    }

    @Test
    void verifyTransactionByTxRef_returnsResponseBody() throws Exception {
        ObjectMapper mapper = new ObjectMapper();
        JsonNode response = mapper.readTree("{\"status\":\"success\"}");
        when(restTemplate.exchange(any(String.class), eq(HttpMethod.GET), any(HttpEntity.class), eq(JsonNode.class)))
                .thenReturn(ResponseEntity.ok(response));

        JsonNode result = service.verifyTransactionByTxRef("tx-123");

        assertEquals("success", result.path("status").asText());
        verify(restTemplate).exchange(any(String.class), eq(HttpMethod.GET), any(HttpEntity.class), eq(JsonNode.class));
    }
}
