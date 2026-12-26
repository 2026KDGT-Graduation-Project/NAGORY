package com.example.backend;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1")
public class MeController {

	// API設計のProfileの形
	public record Profile(
			String id,
			String displayName,
			String iconUrl,
			String preferredLanguage,
			boolean soundEnabled) {
	}

	@GetMapping("/me")
	public Profile me(@AuthenticationPrincipal Jwt jwt) {
		// TODO: #1・#3完了後にprofiles表への保存・取得へ差し替え
		String userId = jwt.getSubject();
		String email = jwt.getClaimAsString("email");
		return new Profile(userId, toDisplayName(email), null, "ja", true);
	}

	// 仮の表示名：emailの「@」より前
	private String toDisplayName(String email) {
		if (email == null) {
			return null;
		}
		int at = email.indexOf('@');
		return at > 0 ? email.substring(0, at) : email;
	}
}
