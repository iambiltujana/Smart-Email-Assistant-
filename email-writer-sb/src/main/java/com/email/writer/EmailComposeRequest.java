package com.email.writer;

import lombok.Data;

@Data
public class EmailComposeRequest {
    private String purpose;
    private String wordLimit;
    private String tone;
}
