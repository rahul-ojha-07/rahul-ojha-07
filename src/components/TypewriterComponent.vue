<template>
  <KineticRotatorComponent :roles="roles" :prefix="prefix" />
</template>

<script>
import KineticRotatorComponent from "./KineticRotatorComponent.vue";

export default {
  name: "TypewriterComponent",
  components: {
    KineticRotatorComponent
  },
  props: {
    roles: {
      type: Array,
      default: () => [
        "Senior Software Engineer",
        "Java & Spring Boot Specialist",
        "Distributed Systems Engineer",
        "Cloud & Kubernetes Architect"
      ]
    },
    prefix: {
      type: String,
      default: "I am a"
    }
  }
};
</script>
