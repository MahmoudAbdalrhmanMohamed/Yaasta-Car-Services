<template>
  <div class="privacy-policy -mt-28" style="direction: ltr">
    <div class="policy-container">
      <h1 class="policy-title">Privacy Policy</h1>

      <div class="policy-content">
        <p class="policy-intro">
          We at YAASTA take your privacy seriously. This Privacy Policy explains
          how we collect, use, and protect your information when you use the
          YAASTA app, whether as a regular user or a service provider (garage
          owner).
        </p>

        <div class="policy-section">
          <h2 class="section-title">Information We Collect</h2>

          <div class="subsection">
            <h3 class="subsection-title">For Regular Users:</h3>
            <ul class="policy-list">
              <li>
                <strong>Location Data:</strong> To help you find nearby service
                providers.
              </li>
              <li>
                <strong>Account Information:</strong> Such as your name, phone
                number, and email address.
              </li>
              <li>
                <strong>Car Information:</strong> Such as car brand, model, and
                year, to provide relevant services.
              </li>
            </ul>
          </div>

          <div class="subsection">
            <h3 class="subsection-title">For Service Providers:</h3>
            <ul class="policy-list">
              <li>
                <strong>Workshop Location:</strong> To display your location on
                the map.
              </li>
              <li>
                <strong>Account Information:</strong> Such as your name, phone
                number, and email address.
              </li>
              <li>
                <strong>Working Hours:</strong> To allow customers to book
                during your available times.
              </li>
              <li>
                <strong>Services Provided:</strong> A description of the
                services your workshop offers.
              </li>
            </ul>
          </div>
        </div>

        <div class="policy-section">
          <h2 class="section-title">How We Use the Information</h2>
          <p>We use the collected data to:</p>
          <ul class="policy-list">
            <li>Match users with nearby service providers.</li>
            <li>
              Allow smooth scheduling and communication between users and
              providers.
            </li>
            <li>Improve the overall experience of using the app.</li>
          </ul>
        </div>

        <div class="policy-section">
          <h2 class="section-title">Data Sharing</h2>
          <p>
            We do not share your personal data with any third-party services or
            companies.
          </p>
        </div>

        <div class="policy-section">
          <h2 class="section-title">Data Security</h2>
          <p>
            We take appropriate security measures to protect your data from
            unauthorized access, alteration, or loss.
          </p>
        </div>

        <div class="policy-section">
          <h2 class="section-title">User Rights</h2>
          <ul class="policy-list">
            <li>
              You can edit or delete your data at any time via your profile
              settings.
            </li>
            <li>
              You can disable location access from your device settings, but
              some features may not work properly.
            </li>
          </ul>
        </div>

        <div class="policy-section contact-section">
          <h2 class="section-title">Contact Us</h2>
          <p>
            If you have any questions regarding this Privacy Policy, please
            contact us at:
          </p>
          <div class="contact-email">
            <span class="email-icon">📧</span>
            <a href="mailto:yaasta.support@gmail.com" class="email-link"
              >yaasta.support@gmail.com</a
            >
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from "vue-i18n";

const { t, locale } = useI18n();

useSeoMeta({
  title: t("seoMega.privacy.title"),
  description: t("seoMega.privacy.description"),
  ogTitle: t("seoMega.privacy.title"),
  ogDescription: t("seoMega.privacy.description"),
  ogUrl: `https://www.yaasta.com/${locale.value}/privacy-policy`,
  twitterTitle: t("seoMega.privacy.title"),
  twitterDescription: t("seoMega.privacy.description"),
  twitterImage: "https://www.yaasta.com/logoWhite.webp",
  twitterCard: "summary",
  ogImage: "https://www.yaasta.com/logoWhite.webp",
  ogSiteName: `https://www.yaasta.com/${locale.value}/privacy-policy`,
  ogImageAlt: t("seoMega.privacy.title"),
  ogImageHeight: "350",
  ogImageWidth: "350",
  ogImageType: "image/webp",
  ogType: "image/webp",
});
</script>

<style scoped>
.privacy-policy {
  background-color: #f8f9fa;
  padding: 40px 0;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
}

.policy-container {
  max-width: 900px;
  margin: 6rem auto 0;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  padding: 40px;
}

.policy-title {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 30px;
  font-weight: 700;
  text-align: center;
  position: relative;
  padding-bottom: 15px;
}

.policy-title::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 3px;
  background-color: #3498db;
}

.policy-intro {
  font-size: 1.1rem;
  line-height: 1.7;
  margin-bottom: 30px;
  color: #555;
}

.policy-section {
  margin-bottom: 35px;
}

.section-title {
  font-size: 1.8rem;
  color: #2c3e50;
  margin-bottom: 20px;
  font-weight: 600;
  position: relative;
  padding-left: 15px;
}

.section-title::before {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  height: 60%;
  width: 4px;
  background-color: #3498db;
  border-radius: 2px;
}

.subsection {
  margin-bottom: 25px;
}

.subsection-title {
  font-size: 1.4rem;
  color: #34495e;
  margin: 25px 0 15px;
  font-weight: 500;
}

.policy-list {
  padding-left: 20px;
  list-style-type: none;
}

.policy-list li {
  position: relative;
  padding-left: 25px;
  margin-bottom: 12px;
  line-height: 1.6;
  color: #555;
}

.policy-list li::before {
  content: "•";
  position: absolute;
  left: 0;
  color: #3498db;
  font-size: 1.4rem;
  line-height: 1;
}

.policy-list li strong {
  color: #2c3e50;
}

.contact-section {
  background-color: #f8fafc;
  padding: 25px;
  border-radius: 8px;
  border-left: 4px solid #3498db;
}

.contact-email {
  display: flex;
  align-items: center;
  margin-top: 15px;
}

.email-icon {
  margin-right: 10px;
  font-size: 1.2rem;
}

.email-link {
  color: #3498db;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s;
}

.email-link:hover {
  color: #2980b9;
  text-decoration: underline;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .policy-container {
    padding: 30px 20px;
  }

  .policy-title {
    font-size: 2rem;
  }

  .section-title {
    font-size: 1.5rem;
  }
}

@media (max-width: 480px) {
  .privacy-policy {
    padding: 20px 0;
  }

  .policy-title {
    font-size: 1.8rem;
  }

  .policy-intro {
    font-size: 1rem;
  }
}
</style>
