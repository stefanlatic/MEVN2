<template>
  <div>
  <h1>Edit Account</h1>
   <article>
    <p v-if="error">Error edit account</p>
    <form @submit.prevent="save">
      <label for="name">Name</label>
      <input type="text" id="name" v-model="name">
      <label for="deposit">Deposit</label>
      <input type="number" v-model="deposit">
      <label for="cCard">Credit Card</label>
      <select name="cCard" v-model="cCard" id="">
        <option value="Visa">Visa</option>
        <option value="Master">Master</option>
      </select>
      <button type="submit">Save</button>
    </form>
  </article>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { ref, onMounted } from 'vue'
import useAccountsStore from '@/stores/accountsStore'
const store = useAccountsStore();

const name = ref('')
const deposit = ref(0)
const cCard = ref('')
const error = ref(false)

const route = useRoute()

onMounted(async () => {
  const res = await store.getOneAccount(route.params.id)
  const data = await res.json()

  name.value = data.name
  deposit.value = data.deposit
  cCard.value = data.cCard
})

async function save() {
  try {
    await store.updateAccount(route.params.id, {
      name: name.value,
      deposit: deposit.value,
      cCard: cCard.value
    })
  } catch (e) {
    error.value = true
  }
}

</script>

<style lang="scss" scoped>

</style>