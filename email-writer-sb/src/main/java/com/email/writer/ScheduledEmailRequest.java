package com.email.writer;

import lombok.Data;

@Data
public class ScheduledEmailRequest {
    private String recipientEmail;
    private String subject;
    private String content;
    private String scheduledTime; // ISO string, e.g. "2026-08-05T09:30"
}
