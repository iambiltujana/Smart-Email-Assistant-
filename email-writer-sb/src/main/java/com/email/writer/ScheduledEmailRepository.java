package com.email.writer;

import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;

public interface ScheduledEmailRepository extends JpaRepository<ScheduledEmail, Long> {
    List<ScheduledEmail> findByStatusAndScheduledTimeBefore(String status, LocalDateTime time);
    List<ScheduledEmail> findAllByOrderByScheduledTimeAsc();
}
