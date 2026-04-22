
<template>
  <div v-if="currentAccount.id">
    <h1>Profile for {{ currentAccount.name }}</h1>
    <router-link to="/">Back</router-link>
    <article>
      <p>Name: {{ currentAccount.name }}</p>
      <p>Deposit: {{ currentAccount.deposit }}</p>
      <p>Credit Card: {{ currentAccount.cCard }}</p>
    </article>
    <div class="min-nav">
      <div>
        <router-link style="margin-right: 15px" :to="`/manage/${currentAccount.id}/notes`">Notes</router-link>
        <router-link :to="`/manage/${currentAccount.id}/edit`">Edit</router-link>
      </div>
      <div>
        <button>Delete</button>
      </div>
    </div>
    <router-view :currentAccount="currentAccount"></router-view>
  </div>
  <div v-else>
    <p>Loading .....</p>
  </div>
</template>

<script setup>
import {useRoute, useRouter} from "vue-router";
import useAccountsStore from "@/stores/accountsStore.js"
import {onMounted, ref} from "vue";

const router = useRouter();

const store = useAccountsStore();

const route = useRoute();
const id = route.params.id;

const currentAccount = ref({})

onMounted(async () => {
  const response = await store.getOneAccount(id)
  if(response.status === 200){
   currentAccount.value = await response.json()
  }else {
   router.push('/')
  }
})

</script>

<style scoped lang="sass">
.min-nav
  display: flex
  justify-content: space-between
  align-items: center
</style>