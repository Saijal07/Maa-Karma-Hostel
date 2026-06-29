package com.maakarmahostel.hostel_backend.service;

import com.maakarmahostel.hostel_backend.model.Complaint;
import com.maakarmahostel.hostel_backend.model.Enquiry;
import com.maakarmahostel.hostel_backend.model.Notice;
import com.maakarmahostel.hostel_backend.model.User;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    private static final String MANAGER_EMAIL = "maakarmahostelbhopal@gmail.com";
    private static final String HOSTEL_NAME   = "Maa Karma Boys Hostel";

    // ─── Core send method ────────────────────────────────────────────────────
    @Async
    public void send(String to, String subject, String html) {
        if (to == null || to.isBlank()) return;
        try {
            MimeMessage msg = mailSender.createMimeMessage();
            MimeMessageHelper h = new MimeMessageHelper(msg, true, "UTF-8");
            h.setFrom(fromEmail, HOSTEL_NAME);
            h.setTo(to);
            h.setSubject(subject);
            h.setText(html, true);
            mailSender.send(msg);
        } catch (Exception e) {
            System.err.println("[EmailService] Failed to send to " + to + " — " + e.getMessage());
        }
    }

    // ─── 1. New enquiry → Manager ─────────────────────────────────────────────
    @Async
    public void notifyManagerNewEnquiry(Enquiry e) {
        String html = template(
            "📋 New Room Enquiry Received",
            "A new enquiry has been submitted on the hostel portal.",
            row("Name",         e.getName()) +
            row("Phone",        e.getPhone()) +
            row("Email",        e.getEmail() != null ? e.getEmail() : "Not provided") +
            row("Room Type",    e.getRoomType()) +
            row("Message",      e.getMessage() != null ? e.getMessage() : "-"),
            "View Enquiries", "http://localhost:3002/manager/enquiries"
        );
        send(MANAGER_EMAIL, "New Enquiry: " + e.getName() + " — " + e.getRoomType() + " Room", html);
    }

    // ─── 2. Enquiry confirmation → Enquirer ───────────────────────────────────
    @Async
    public void sendEnquiryConfirmation(Enquiry e) {
        if (e.getEmail() == null || e.getEmail().isBlank()) return;
        String html = template(
            "✅ Enquiry Received!",
            "Hi " + e.getName() + ", thank you for your interest in Maa Karma Boys Hostel, Bhopal.",
            row("Room Type Requested", e.getRoomType()) +
            row("Our Phone", "9009443530 / 7691985560") +
            row("Email", "maakarmahostelbhopal@gmail.com") +
            row("Office Hours", "9:00 AM – 8:00 PM, Mon–Sun") +
            "<tr><td colspan='2' style='padding:12px 0;font-size:13px;color:#475569;'>" +
            "Our manager will call you within <strong>24 hours</strong> to confirm your admission.</td></tr>",
            "View Rooms & Pricing", "http://localhost:3002/rooms"
        );
        send(e.getEmail(), "We received your enquiry — " + HOSTEL_NAME, html);
    }

    // ─── 3. Welcome email → New resident (with credentials) ──────────────────
    @Async
    public void sendWelcomeEmail(User user, String rawPassword) {
        if (user.getEmail() == null || user.getEmail().isBlank()) return;
        String html = template(
            "🏠 Welcome to Maa Karma Boys Hostel!",
            "Hi " + user.getFullName() + ", your resident account has been created. Use the credentials below to log in.",
            row("Username",       user.getUsername()) +
            row("Password",       rawPassword) +
            row("Room Number",    user.getRoomNumber() != null ? user.getRoomNumber() : "-") +
            row("Room Type",      user.getRoomType() != null ? user.getRoomType() : "-") +
            row("Monthly Rent",   user.getMonthlyRent() != null ? "₹" + user.getMonthlyRent() : "-") +
            row("Check-in Date",  user.getCheckInDate() != null ? user.getCheckInDate() : "-"),
            "Login to Portal", "http://localhost:3002/login"
        );
        send(user.getEmail(), "Welcome to " + HOSTEL_NAME + " — Your Login Credentials", html);
    }

    // ─── 4. New complaint → Manager ───────────────────────────────────────────
    @Async
    public void notifyManagerNewComplaint(Complaint c) {
        String urgencyColor = switch (c.getUrgency()) {
            case "high"   -> "#DC2626";
            case "medium" -> "#D97706";
            default       -> "#64748B";
        };
        String html = template(
            "🔧 New Complaint Raised",
            "A resident has submitted a new complaint.",
            row("Resident",    c.getUsername()) +
            row("Category",    c.getCategory()) +
            row("Title",       c.getTitle()) +
            row("Description", c.getDescription()) +
            "<tr><td style='padding:8px 12px;font-size:13px;color:#64748B;width:140px'>Urgency</td>" +
            "<td style='padding:8px 12px;font-size:13px;'><span style='color:" + urgencyColor + ";font-weight:600'>" +
            c.getUrgency().toUpperCase() + "</span></td></tr>",
            "View Complaints", "http://localhost:3002/manager/complaints"
        );
        send(MANAGER_EMAIL, "[" + c.getUrgency().toUpperCase() + "] Complaint: " + c.getTitle(), html);
    }

    // ─── 5. Complaint status update → Resident ────────────────────────────────
    @Async
    public void sendComplaintStatusUpdate(Complaint c, String residentEmail, String residentName) {
        if (residentEmail == null || residentEmail.isBlank()) return;
        String statusLabel = switch (c.getStatus()) {
            case "in_progress" -> "In Progress 🔄";
            case "resolved"    -> "Resolved ✅";
            case "rejected"    -> "Rejected ❌";
            default            -> c.getStatus();
        };
        String html = template(
            "Complaint Update — " + statusLabel,
            "Hi " + residentName + ", the status of your complaint has been updated.",
            row("Complaint",   c.getTitle()) +
            row("Category",    c.getCategory()) +
            row("New Status",  statusLabel) +
            row("Urgency",     c.getUrgency()),
            "View My Complaints", "http://localhost:3002/complaints"
        );
        send(residentEmail, "Your complaint is now " + statusLabel + " — " + HOSTEL_NAME, html);
    }

    // ─── 6. New notice → Resident ─────────────────────────────────────────────
    @Async
    public void sendNoticeToResident(User resident, Notice notice) {
        if (resident.getEmail() == null || resident.getEmail().isBlank()) return;
        String icon = switch (notice.getType()) {
            case "alert" -> "🚨";
            case "event" -> "🎉";
            default      -> "📢";
        };
        String html = template(
            icon + " " + notice.getTitle(),
            "Hi " + resident.getFullName() + ", a new notice has been posted by management.",
            row("Type",    notice.getType().toUpperCase()) +
            "<tr><td colspan='2' style='padding:12px;background:#F8FAFC;border-radius:8px;font-size:13px;color:#334155;line-height:1.7'>" +
            notice.getBody() + "</td></tr>",
            "View All Notices", "http://localhost:3002/notices"
        );
        send(resident.getEmail(), icon + " Notice: " + notice.getTitle() + " — " + HOSTEL_NAME, html);
    }

    // ─── HTML helpers ─────────────────────────────────────────────────────────
    private String row(String label, String value) {
        return "<tr>" +
               "<td style='padding:8px 12px;font-size:13px;color:#64748B;width:140px;vertical-align:top'>" + label + "</td>" +
               "<td style='padding:8px 12px;font-size:13px;color:#0F172A;font-weight:500'>" + (value != null ? value : "-") + "</td>" +
               "</tr>";
    }

    private String template(String heading, String subtext, String rows, String btnLabel, String btnUrl) {
        return """
            <!DOCTYPE html>
            <html>
            <body style="margin:0;padding:0;background:#F1F5F9;font-family:'Segoe UI',Arial,sans-serif">
            <table width="100%%" cellpadding="0" cellspacing="0" style="background:#F1F5F9;padding:32px 0">
              <tr><td align="center">
                <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08)">

                  <!-- Header -->
                  <tr><td style="background:#1D4ED8;padding:28px 32px;text-align:center">
                    <div style="font-size:13px;color:#93C5FD;font-weight:600;letter-spacing:1px;text-transform:uppercase;margin-bottom:6px">Maa Karma Boys Hostel · Bhopal</div>
                    <div style="font-size:22px;font-weight:700;color:#ffffff">%s</div>
                  </td></tr>

                  <!-- Subtext -->
                  <tr><td style="padding:20px 32px 4px;font-size:14px;color:#475569">%s</td></tr>

                  <!-- Data rows -->
                  <tr><td style="padding:8px 20px 20px">
                    <table width="100%%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">
                      %s
                    </table>
                  </td></tr>

                  <!-- CTA Button -->
                  <tr><td style="padding:0 32px 28px;text-align:center">
                    <a href="%s" style="display:inline-block;background:#1D4ED8;color:#ffffff;text-decoration:none;padding:12px 28px;border-radius:10px;font-size:13px;font-weight:600">%s →</a>
                  </td></tr>

                  <!-- Footer -->
                  <tr><td style="background:#F8FAFC;padding:16px 32px;text-align:center;font-size:11px;color:#94A3B8;border-top:1px solid #E2E8F0">
                    Press Colony, Anand Nagar, Bhopal (M.P.) · 9009443530 · maakarmahostelbhopal@gmail.com
                  </td></tr>

                </table>
              </td></tr>
            </table>
            </body>
            </html>
            """.formatted(heading, subtext, rows, btnUrl, btnLabel);
    }
}
