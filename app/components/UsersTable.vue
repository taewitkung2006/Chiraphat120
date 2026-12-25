<template>
    <div>
        <h1 class="text-3xl font-bold">ข้อมูล Users</h1>
        <div class="m-3">
            <Button @click="insertDialog = true"icon="fas fa-plus-circle"label="เพิ่ม User"/>
        </div>
        <div class="w-full mt-5">
            <DataTable :value="users"tableStyle="min-width: 50rem"stripedRows selectionMode="single">
                <Column field="userName" header="ชื่อผู้ใช้" />
                <Column field="userFullName"header="ชื่อ - นามสกุล"/>
                <Column field="userEmail" header="อีเมล" />
                <Column field="createdAt" header="วันที่สร้าง" />
                <Column header="Actions">
                    <template #body="{ data }">
                        <Button icon="fas fa-edit"severity="warn"class="mx-1"@click="updateUser(data.userId)"/>
                        <Button icon="fas fa-trash"severity="danger"class="mx-1"@click="deleteUser(data.userId)"/>
                    </template>
                </Column>
            </DataTable>
        </div>

        <Divider class="mt-8" />

        <div class="flex justify-center">
            <Dialog v-model:visible="insertDialog"modal header="insertDialog":style="{ width: '24rem' }">
                <UsersInsert @insertStatus="inserted" />
            </Dialog>
        </div>
        <div class="flex justify-center">
            <Dialog v-model:visible="updateDialog"modal header="updateDialog":style="{ width: '24rem' }">
                <UsersUpdate :userId="userId" @updateStatus="updated" />
            </Dialog>
        </div>
        <div class="flex justify-center">
            <Dialog v-model:visible="deleteDialog"modal header="deleteDialog":style="{ width: '24rem' }">
                <UsersDelete :userId="userId" @deleteStatus="deleted"/>
            </Dialog>
        </div>
    </div>
</template>

<script setup>
const users = ref([])
const userId = ref('')
const insertDialog = ref(false)
const updateDialog = ref(false)
const deleteDialog = ref(false)

onMounted(async () => {
    await getUsers()
})

async function getUsers() {
    const response = await $fetch('/api/users', {
        method: 'GET',
    })

    if (response.status) {
        users.value = response.data
    }
}

async function inserted(event) {
    if (event.status) {
        insertDialog.value = false
        await getUsers()
    }
}

function updateUser(uid) {
    userId.value = uid
    updateDialog.value = true
}

async function updated(event) {
    if (event.status) {
        updateDialog.value = false
        await getUsers()
    }
}

function deleteUser(uid) {
    userId.value = uid
    deleteDialog.value = true
}

async function deleted(event) {
    if (event.status) {
        deleteDialog.value = false
        await getUsers()
    }
}
</script>