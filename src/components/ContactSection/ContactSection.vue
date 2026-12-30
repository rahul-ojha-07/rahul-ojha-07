<template>
  <section id="contact" class="section-wrapper contact-section">
    <div class="section-header">
      <span class="section-tag">Get in Touch</span>
      <h2>Contact Rahul Ojha</h2>
      <p class="section-desc">
        Have a question about my work or a role in mind? Send me a message.
      </p>
    </div>

    <div class="contact-layout">
      <!-- Contact Info Cards -->
      <div class="contact-info-panel">
        <img class="contact-art" src="@/assets/undraw/contact-us.svg" alt="" loading="lazy" width="960" height="462" />
        <div class="info-card">
          <div class="info-icon"><i class="fas fa-envelope"></i></div>
          <div class="info-text">
            <h3>Email</h3>
            <a href="mailto:contact@rahulojha.in">contact@rahulojha.in</a>
          </div>
        </div>

        <div class="info-card">
          <div class="info-icon"><i class="fas fa-map-marker-alt"></i></div>
          <div class="info-text">
            <h3>Location</h3>
            <p>{{ profile.location || 'Bengaluru, Karnataka, India' }}</p>
          </div>
        </div>

        <div class="info-card">
          <div class="info-icon"><i class="fas fa-briefcase"></i></div>
          <div class="info-text">
            <h3>Current Focus</h3>
            <p>{{ profile.company || 'Rakuten India' }} &bull; Senior Software Engineer</p>
          </div>
        </div>

        <div class="info-card highlight">
          <div class="info-icon"><i class="fas fa-bolt"></i></div>
          <div class="info-text">
            <h3>Response Commitment</h3>
            <p>Guaranteed response within 24-48 business hours.</p>
          </div>
        </div>
      </div>

      <!-- Contact Form -->
      <div class="contact-form-panel">
        <form class="modern-contact-form" @submit.prevent="sendMessage">
          <div class="form-row">
            <div class="form-group">
              <label for="contact-name">Your Name <span class="required">*</span></label>
              <input
                type="text"
                id="contact-name"
                v-model="name"
                required
                placeholder="e.g. Jane Doe"
                :class="{ 'has-error': errors.name }"
              />
              <span v-if="errors.name" class="error-msg">{{ errors.name }}</span>
            </div>

            <div class="form-group">
              <label for="contact-email">Email Address <span class="required">*</span></label>
              <input
                type="email"
                id="contact-email"
                v-model="email"
                required
                placeholder="e.g. jane@company.com"
                :class="{ 'has-error': errors.email }"
              />
              <span v-if="errors.email" class="error-msg">{{ errors.email }}</span>
            </div>
          </div>

          <div class="form-group">
            <label for="contact-subject">Subject</label>
            <input
              type="text"
              id="contact-subject"
              v-model="subject"
              placeholder="e.g. Backend Engineering Role / Architecture Consulting"
            />
          </div>

          <div class="form-group">
            <label for="contact-message">Message <span class="required">*</span></label>
            <textarea
              id="contact-message"
              v-model="message"
              rows="5"
              required
              placeholder="Describe your project, position, or message in detail..."
              :class="{ 'has-error': errors.message }"
            ></textarea>
            <span v-if="errors.message" class="error-msg">{{ errors.message }}</span>
          </div>

          <div class="form-actions">
            <button
              v-if="hasFormContent"
              type="button"
              class="btn-reset-form"
              @click="promptClearForm"
              title="Clear all fields"
            >
              <i class="fas fa-trash-alt"></i> Clear Form
            </button>

            <button
              type="submit"
              class="btn-send-message"
              :disabled="isSending"
            >
              <i v-if="isSending" class="fas fa-spinner fa-spin"></i>
              <i v-else class="fas fa-paper-plane"></i>
              <span>{{ isSending ? 'Sending Message...' : 'Send Message' }}</span>
            </button>
          </div>
        </form>

        <!-- Success notification -->
        <Transition name="fade">
          <div v-if="messageSent" class="success-alert" role="alert">
            <i class="fas fa-check-circle"></i>
            <div>
              <strong>Message Sent Successfully!</strong>
              <p>Thank you for reaching out. I'll get back to you shortly.</p>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<script src="./ContactSection.js"></script>
<style src="./ContactSection.scss" lang="scss"></style>
