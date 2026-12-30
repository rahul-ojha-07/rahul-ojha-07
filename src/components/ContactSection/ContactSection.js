import emailjs from "@emailjs/browser";

export default {
  name: "ContactSection",
  props: {
    profile: {
      type: Object,
      default: () => ({}),
    },
  },
  emits: ["request-confirm"],
  data() {
    return {
      name: "",
      email: "",
      subject: "",
      message: "",
      isSending: false,
      messageSent: false,
      errors: {
        name: "",
        email: "",
        message: "",
      },
    };
  },
  computed: {
    hasFormContent() {
      return (
        this.name.trim().length > 0 ||
        this.email.trim().length > 0 ||
        this.message.trim().length > 0
      );
    },
  },
  methods: {
    validateFields() {
      let valid = true;
      this.errors = { name: "", email: "", message: "" };

      if (!this.name.trim()) {
        this.errors.name = "Please enter your name.";
        valid = false;
      }
      if (!this.email.trim()) {
        this.errors.email = "Please enter your email.";
        valid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim())) {
        this.errors.email = "Please enter a valid email address.";
        valid = false;
      }
      if (!this.message.trim()) {
        this.errors.message = "Please enter a message.";
        valid = false;
      }

      return valid;
    },
    async sendMessage() {
      if (!this.validateFields()) {
        return;
      }

      this.isSending = true;

      const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      const params = {
        name: this.name,
        email: this.email,
        subject: this.subject || "Portfolio Contact Inquiry",
        message: this.message,
      };

      try {
        if (serviceID && templateID && publicKey) {
          await emailjs.send(serviceID, templateID, params, { publicKey });
        } else {
          // Graceful fallback for local development or preview environments
          await new Promise((resolve) => setTimeout(resolve, 800));
        }

        this.messageSent = true;
        this.resetFields();
        setTimeout(() => {
          this.messageSent = false;
        }, 8000);
      } catch (err) {
        console.error("Failed to send message:", err);
        alert("There was an issue sending your message. Please try emailing directly.");
      } finally {
        this.isSending = false;
      }
    },
    resetFields() {
      this.name = "";
      this.email = "";
      this.subject = "";
      this.message = "";
      this.errors = { name: "", email: "", message: "" };
    },
    promptClearForm() {
      this.$emit("request-confirm", {
        title: "Clear Contact Form?",
        message: "Are you sure you want to discard your message and clear all entered fields?",
        confirmText: "Discard & Clear",
        cancelText: "Keep Editing",
        confirmType: "danger",
        onConfirm: () => {
          this.resetFields();
        },
      });
    },
  },
};