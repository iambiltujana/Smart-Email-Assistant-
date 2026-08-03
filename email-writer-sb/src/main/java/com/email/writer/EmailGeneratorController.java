package com.email.writer;

import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/email")
@AllArgsConstructor
@CrossOrigin(origins = "*")
public class EmailGeneratorController {

    private final EmailGeneratorService emailGeneratorService;
    private final EmailHistoryRepository historyRepo;
    private final EmailSchedulerService emailSchedulerService;
    private final ScheduledEmailRepository scheduledEmailRepository;


    @PostMapping("/generate")
    public ResponseEntity<String> generateEmail(@RequestBody EmailRequest emailRequest) {
        return ResponseEntity.ok(emailGeneratorService.generateEmailReply(emailRequest));
    }

    @PostMapping("/generate-email")
    public ResponseEntity<String> composeEmail(@RequestBody EmailComposeRequest req) {
        return ResponseEntity.ok(emailGeneratorService.generateEmail(req));
    }

    @GetMapping("/history")
    public ResponseEntity<List<EmailHistory>> getHistory() {
        return ResponseEntity.ok(historyRepo.findAllByOrderByCreatedAtDesc());
    }

    @DeleteMapping("/history/{id}")
    public ResponseEntity<Void> deleteHistory(@PathVariable Long id) {
        historyRepo.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/schedule")
    public ResponseEntity<ScheduledEmail> scheduleEmail(@RequestBody ScheduledEmailRequest req) {
        return ResponseEntity.ok(emailSchedulerService.scheduleEmail(req));
    }

    @GetMapping("/scheduled")
    public ResponseEntity<List<ScheduledEmail>> getScheduledEmails() {
        return ResponseEntity.ok(scheduledEmailRepository.findAllByOrderByScheduledTimeAsc());
    }
}
