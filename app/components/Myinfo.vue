<template>
    <div>
        <h1 class="text-brown-500 text-center">ชื่อ: {{ name }}</h1>
        <h2 class="text-brown-500 text-center">แผนกวิชา: {{ department }}</h2>
        <h3 class="text-brown-500 text-center">ศึกษาอยู่ที่: {{ school }}</h3>
    </div>
</template>

<script setup>
import {ref} from "vue";
const name = ref("นายจิรภัทร อารมณ์ (Chiraphat Arrom)");
const department = ref("เทคนิคคอมพิวเตอร์");
const school = ref("วิทยาลัยเทคนิคแพร่")
</script>