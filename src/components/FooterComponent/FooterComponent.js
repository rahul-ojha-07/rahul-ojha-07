import { appendUtmParameters } from "@/utils/utmUtils";

export default {
  name: "FooterComponent",
  props: {
    links: { type: Array, required: true },
    profile: {
      type: Object,
      default: () => ({}),
    },
  },
  computed: {
    currentYear() {
      return new Date().getFullYear();
    },
  },
  methods: {
    formatLink(url) {
      return appendUtmParameters(url);
    },
  },
};
