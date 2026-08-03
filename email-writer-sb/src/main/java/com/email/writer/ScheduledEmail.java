package com.email.writer;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "scheduled_email")
@Data
public class ScheduledEmail {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String recipientEmail;
    private String subject;

    @Column(length = 4000)
    private String content;

    private LocalDateTime scheduledTime;

    private String status = "PENDING"; // PENDING, SENT, FAILED

    private LocalDateTime createdAt = LocalDateTime.now();
}
