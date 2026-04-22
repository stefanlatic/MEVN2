<template>
  <div>
    <h1>Add Account</h1>
    <router-link to="/">Back to accounts</router-link>
  </div>
  <article>
    <p v-if="error">Error creating account</p>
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
</template>

<script setup>
import {ref} from "vue";
import {useRouter} from "vue-router";
import useAccountsStore from "@/stores/accountsStore.js"

const router = useRouter();
const store = useAccountsStore();

const name = ref("")
const deposit = ref(0)
const cCard = ref("")
const error = ref(null)

const save =async () => {
 const response =await store.saveAccount({name: name.value, deposit: deposit.value, cCard: cCard.value})
  console.log(response)
  if(response.status === 201){
   router.push('/')
  }else{
    error.value = "Error creating account"
  }

}

</script>

<style lang="scss" scoped>

</style>