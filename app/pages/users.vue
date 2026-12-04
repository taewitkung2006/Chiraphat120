<template>
    <div>
        <h1 class="text-3xl font-bold">ข้อมูล Users</h1>
        <div class="w-full">
        <DataTable :value="users" tableStyle="min-width: 50rem" stripedRows selectionMode="single">
            <Column field="userName" header="ชื่อผู้ใช้" />
            <Column field="userFullName" header="ชื่อ-นามสกุล" />
            <Column field="userEmail" header="อีเมล" />
            <Column field="createAt" header="วันที่สร้าง" />
        </DataTable>
    </div>
        <div class="mt-5">
            <h2 class="text-2xl font-bold text-green-600">เพิ่มข้อมูล User</h2>
            <div class="mt-5">
            <FloatLabel class="mt-8">
                <InputText id="userName" v-model="user.userName"/>
                <label for="userName">ชื่อผู้ใช้</label>
            </FloatLabel>
            <FloatLabel class="mt-8">
                <InputText id="userPassword" v-model="user.userPassword"/>
                <label for="userPassword">รหัสผ่าน</label>
            </FloatLabel>
            <FloatLabel class="mt-8">
                <InputText id="userFullName" v-model="user.userFullName"/>
                <label for="userFullName">ชื่อ-นามสกุล</label>
            </FloatLabel>
            <FloatLabel class="mt-8">
                <InputText id="userEmail" v-model="user.userEmail"/>
                <label for="userEmail">อีเมล</label>
            </FloatLabel>
            <Button class="mt-8" label="บันทึก" icon="fas fa-save" @click="insertUser()" severity="success"/>
            </div>
        </div>
    </div>
</template>

<script setup>
import Swal from 'sweetalert2'

let users = ref([])
let user = ref({})

onMounted(async () => {
getUsers();
});

async function getUsers() {
    const response = await $fetch('/api/users', {
        method: 'GET',
    })
    if(response.status) {
        users.value = response.data;
    }
}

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
            getUsers();
            user.value = {};
        });
    }
}
</script>