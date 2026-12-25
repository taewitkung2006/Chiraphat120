<template>
        <div class="mt-2">
            <h2 class="text-2xl font-bold text-red-600">ลบข้อมูล User (Id:{{ props.userId }})</h2>
            <div class="mt-5">
            <FloatLabel class="mt-8">
                <InputText id="userName" v-model="user.userName" class="w-full"readonly/>
                <label for="userName">ชื่อผู้ใช้</label>
            </FloatLabel>
            <FloatLabel class="mt-8">
                <InputText id="userFullName" v-model="user.userFullName" class="w-full"disabled/>
                <label for="userFullName">ชื่อ-นามสกุล</label>
            </FloatLabel>
            <Divider class="my-8"/>
            <FloatLabel class="mt-8">
                <InputText id="confirm" v-model="user.confirm" class="w-full"/>
                <label for="confirm">กรอก "ลบ" หรือ "delete" เพื่อยืนยัน</label>
            </FloatLabel>
            <Button class="mt-8" label="ลบ" icon="fas fa-save" @click="deleteUser()" severity="danger"/>
            </div>
        </div>
</template>
<script setup>
import Swal from 'sweetalert2'

const emit = defineEmits(['updateStatus'])
const props = defineProps({
    userId: {
        type: String,
        default: ""
    }
})

let user = ref({})
let confirm = ref({})

onMounted(async () => {
    await getUserById(props.userId)
});

async function getUserById(userId){
    const response = await $fetch('/api/users', {
        method: 'GET',
        params: {
            fn: 'getById',
            userId: userId
        }
    })
}

async function deleteUser() {
    if(confirm.value != "ลบ" && confirm.value.tolocalLowerCase() != "delete")
        return
    const response = await $fetch('/api/users', {
        method: 'DELETE',
        body: {
            userId: props.userId
        }
    })

    if(response.status) {
        Swal.fire({
            icon: 'success',
            title: 'สำเร็จ',
            text: 'บันทึกข้อมูลเรียบร้อยแล้ว',
        }).then(() => {
            emit('deleteStatus', {
                status: true,
            });
            user.value = {};
        });
    }
}
</script>