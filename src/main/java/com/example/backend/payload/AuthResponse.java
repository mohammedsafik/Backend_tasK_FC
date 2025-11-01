package com.example.backend.payload;

public class AuthResponse {
    private String token;
    private String tokenType = "Bearer";
    private long expiresInMs;

    public AuthResponse(String token, long expiresInMs) {
        this.token = token;
        this.expiresInMs = expiresInMs;
    }
    // getters
    public String getToken() {
        return token;
    }
    public String getTokenType() {
        return tokenType;   
}
    public long getExpiresInMs() {
        return expiresInMs;
    }
}
