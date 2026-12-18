<template>
        <div class="mt-2">
            <h2 class="text-2xl font-bold text-green-600">เพิ่มข้อมูล User</h2>
            <div class="mt-5">
            <FloatLabel class="mt-8">
                <InputText id="userName" v-model="user.userName" class="w-full"/>
                <label for="userName">ชื่อผู้ใช้</label>
            </FloatLabel>
            <FloatLabel class="mt-8">
                <InputText id="userPassword" v-model="user.userPassword" class="w-full"/>
                <label for="userPassword">รหัสผ่าน</label>
            </FloatLabel>
            <FloatLabel class="mt-8">
                <InputText id="userFullName" v-model="user.userFullName" class="w-full"/>
                <label for="userFullName">ชื่อ-นามสกุล</label>
            </FloatLabel>
            <FloatLabel class="mt-8">
                <InputText id="userEmail" v-model="user.userEmail" class="w-full"/>
                <label for="userEmail">อีเมล</label>
            </FloatLabel>
            <Button class="mt-8" label="บันทึก" icon="fas fa-save" @click="insertUser()" severity="success"/>
            </div>
        </div>
</template>
<script setup>
import Swal from 'sweetalert2'

const emit = defineEmits(['insertStatus'])

let user = ref({})

onMounted(async () => {
});

async function insertUser() {
    const response = await $fetch('/api/users', {
        method: 'POST',
        body: user.value
    })

    if(response.status) {
        Swal.fire({
            icon: 'success',
            title: 'สำเร็จ',
            text: 'บันทึกข้อมูลเรียบร้อยแล้ว',
        }).then(() => {
            emit('insertStatus', {
                status: true,
                insertId: response.data
            });
            user.value = {};
        });
    }
}
</script>