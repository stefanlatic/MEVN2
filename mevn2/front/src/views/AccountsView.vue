<template>
  <div>
    <h1>Account Page</h1>
   <router-link to="/create">Create Account</router-link>
  </div>
  <div class="accounts">
    <table>
      <thead>
      <tr>
        <th>Name</th>
        <th>Deposit</th>
        <th>Credit Card</th>
        <th>Actions</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="account in accounts" :key="account.id">
        <td>{{account.name}}</td>
        <td>{{account.deposit}}</td>
        <td>{{account.cCard}}</td>
        <td><router-link type="button" :to="`/manage/${account.id}`">Manage</router-link></td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import {onMounted, ref} from "vue";
  import useAccountsStore from "@/stores/accountsStore.js"
  const store = useAccountsStore();

  const accounts = ref([])

  onMounted(async () => {
   accounts.value = await store.getAccounts()
  })
</script>

<style scoped lang="sass">
div:first-child
  display: flex
  justify-content: space-between
  align-items: center
  margin-bottom: 20px

.accounts
  width: 80%
  margin: 0 auto

a
  padding: 5px 10px

td
  a
    margin-top: 15px

</style>