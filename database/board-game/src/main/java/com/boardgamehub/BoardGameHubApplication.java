package com.boardgamehub;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * BoardGameHubApplication
 * Main entry point for the Board Game Hub Spring Boot Application.
 */
@SpringBootApplication
public class BoardGameHubApplication {

    public static void main(String[] args) {
        SpringApplication.run(BoardGameHubApplication.class, args);
        System.out.println("==================================================================");
        System.out.println("   🎲 Board Game Hub Backend is running at http://localhost:8080   ");
        System.out.println("   Frontend UI available at: http://localhost:8080/index.html    ");
        System.out.println("   H2 Console (if profile=h2): http://localhost:8080/h2-console  ");
        System.out.println("==================================================================");
    }
}
