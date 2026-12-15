package com.translator.auth;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;

@Service
class AccountService implements UserDetailsService {
    private final JdbcClient database;

    AccountService(JdbcClient database) {
        this.database = database;
    }

    @Override
    public UserDetails loadUserByUsername(String username) {
        return database.sql("SELECT password_hash FROM translator_account WHERE username = :username")
                .param("username", username)
                .query(String.class)
                .optional()
                .map(hash -> User.withUsername(username).password(hash).roles("USER").build())
                .orElseThrow(() -> new UsernameNotFoundException("Account not found"));
    }

    @Bean
    ApplicationRunner createInitialAccount(PasswordEncoder encoder,
                                           @Value("${translator.initial-username}") String username,
                                           @Value("${translator.initial-password}") String password) {
        return args -> {
            if (password.isEmpty()) {
                return;
            }

            String normalizedUsername = username.trim();
            if (normalizedUsername.isBlank() || normalizedUsername.length() > 100) {
                throw new IllegalArgumentException("TRANSLATOR_INITIAL_USERNAME must contain 1 to 100 characters");
            }
            if (password.isBlank() || password.getBytes(StandardCharsets.UTF_8).length
                    > SecurityConfiguration.BCRYPT_PASSWORD_MAX_BYTES) {
                throw new IllegalArgumentException("TRANSLATOR_INITIAL_PASSWORD must be nonblank and at most 72 UTF-8 bytes");
            }

            database.sql("""
                    INSERT INTO translator_account (username, password_hash)
                    VALUES (:username, :passwordHash)
                    ON CONFLICT (username) DO NOTHING
                    """)
                    .param("username", normalizedUsername)
                    .param("passwordHash", encoder.encode(password))
                    .update();
        };
    }
}
