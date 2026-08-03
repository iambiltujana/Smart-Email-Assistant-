package com.email.writer;

import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EmailSchedulerService {

    private final ScheduledEmailRepository scheduledEmailRepository;
    private final JavaMailSender mailSender;

    public ScheduledEmail scheduleEmail(ScheduledEmailRequest req) {
        ScheduledEmail entry = new ScheduledEmail();
        entry.setRecipientEmail(req.getRecipientEmail());
        entry.setSubject(req.getSubject());
        entry.setContent(req.getContent());
        entry.setScheduledTime(LocalDateTime.parse(req.getScheduledTime()));
        entry.setStatus("PENDING");
        return scheduledEmailRepository.save(entry);
    }

    // Checks every 60 seconds for due emails and sends them
    @Scheduled(fixedRate = 60000)
    public void processDueEmails() {
        List<ScheduledEmail> due = scheduledEmailRepository
                .findByStatusAndScheduledTimeBefore("PENDING", LocalDateTime.now());

        for (ScheduledEmail email : due) {
            try {
                sendEmail(email);
                email.setStatus("SENT");
            } catch (Exception e) {
                email.setStatus("FAILED");
            }
            scheduledEmailRepository.save(email);
        }
    }

    private void sendEmail(ScheduledEmail email) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email.getRecipientEmail());
        message.setSubject(email.getSubject());
        message.setText(email.getContent());
        mailSender.send(message);
    }
}
