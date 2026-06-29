package com.maakarmahostel.hostel_backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class HostelBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(HostelBackendApplication.class, args);
	}

}
