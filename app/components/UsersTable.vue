<template>
    <div>
        <!-- หัวข้อ -->
        <h1 class="text-3xl font-bold">ข้อมูล Users</h1>
        <!-- ปุ่มเพิ่ม User -->
        <div class="m-3">
            <Button @click="insertDialog = true"icon="fas fa-plus-circle"label="เพิ่ม User"/>
        </div>
        <!-- ตารางข้อมูล Users -->
        <div class="w-full mt-5">
            <DataTable :value="users"tableStyle="min-width: 50rem"stripedRows selectionMode="single">
                <Column field="userName" header="ชื่อผู้ใช้" />
                <Column field="userFullName"header="ชื่อ - นามสกุล"/>
                <Column field="userEmail" header="อีเมล" />
                <Column field="createdAt" header="วันที่สร้าง" />
                <!-- ปุ่ม Actions -->
                <Column header="Actions">
                    <template #body="{ data }">
                        <Button icon="fas fa-edit"severity="warn"class="mx-1"@click="updateUser(data.userId)"/>
                        <Button icon="fas fa-trash"severity="danger"class="mx-1"@click="deleteUser(data.userId)"/>
                    </template>
                </Column>
            </DataTable>
        </div>

        <Divider class="mt-8" />

        <!-- Dialog เพิ่ม Users -->
        <div class="flex justify-center">
            <Dialog v-model:visible="insertDialog"modal header="insertDialog":style="{ width: '24rem' }">
                <UsersInsert @insertStatus="inserted" />
            </Dialog>
        </div>
        <!-- Dialog แก้ไข Users -->
        <div class="flex justify-center">
            <Dialog v-model:visible="updateDialog"modal header="updateDialog":style="{ width: '24rem' }">
                แก้ไข
            </Dialog>
        </div>

        <!-- Dialog ลบ Users -->
        <div class="flex justify-center">
            <Dialog v-model:visible="deleteDialog"modal header="deleteDialog":style="{ width: '24rem' }">
                ลบ
            </Dialog>
        </div>
    </div>
</template>

<script setup>
// กำหนดตัวแปร
const users = ref([])
const insertDialog = ref(false)
const updateDialog = ref(false)
const deleteDialog = ref(false)
// Lifecycle
onMounted(async () => {
    await getUsers()
})
// ดึงข้อมูล Users
async function getUsers() {
    const response = await $fetch('/api/users', {
        method: 'GET',
    })

    if (response.status) {
        users.value = response.data
    }
}
// เพิ่ม Users
async function inserted(event) {
    if (event.status) {
        insertDialog.value = false
        await getUsers()
    }
}
// แก้ไข Users
function updateUser(userId) {
    updateDialog.value = true
}
// ลบ Users
function deleteUser(userId) {
    deleteDialog.value = true
}
</script>
