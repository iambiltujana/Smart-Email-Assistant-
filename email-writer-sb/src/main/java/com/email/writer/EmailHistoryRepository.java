package com.email.writer;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EmailHistoryRepository extends JpaRepository<EmailHistory, Long> {
    List<EmailHistory> findAllByOrderByCreatedAtDesc();
}
