package com.example.backend;

import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate; // ★追加
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class HelloController {

	// ★追加：Springが自動で用意してくれるDB接続用の部品
	private final JdbcTemplate jdbcTemplate;

	// ★追加：コンストラクタで受け取る
	public HelloController(JdbcTemplate jdbcTemplate) {
		this.jdbcTemplate = jdbcTemplate;
	}

	@GetMapping("/hello")
	public Map<String, String> sayHello() {
		return Map.of("message", "NAGORYのJavaサーバーと繋がりました！");
	}

	// ★追加：DBに接続できるか確認する
	@GetMapping("/db-check")
	public Map<String, String> dbCheck() {
		String version = jdbcTemplate.queryForObject("select version()", String.class);
		return Map.of("db", version);
	}
}