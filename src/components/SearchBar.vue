<template>
  <form class="row g-2" @submit.prevent="$emit('submit')">
    <div class="col">
      <input
        class="form-control"
        :placeholder="placeholder"
        :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)"
      />
    </div>
    <div class="col-auto">
      <button class="btn btn-primary" type="submit">{{ buttonText }}</button>
    </div>
  </form>
</template>

<script setup>
defineProps({
  modelValue: String,
  placeholder: { type: String, default: "Cerca…" },
  buttonText: { type: String, default: "Cerca" },
});
defineEmits(["update:modelValue", "submit"]);
</script>
