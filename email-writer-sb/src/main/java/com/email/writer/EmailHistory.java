package com.email.writer;

import jakarta.persistence.*;
        import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "email_history")
@Data
public class EmailHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String type;       // "Email Generator" or "Reply Generator"
    private String tone;

    @Column(length = 4000)
    private String content;

    @Column(length = 200)
    private String subtitle;

    private LocalDateTime createdAt = LocalDateTime.now();
}
