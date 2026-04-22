<template>
  <div>
    <router-link style="margin-right: 15px" :to="`/manage/${currentAccount.id}/notes`">Show Notes</router-link>
    <router-link style="margin-right: 15px" :to="`/manage/${currentAccount.id}/notes/add`">Add Notes</router-link>
  </div>
  <router-view :currentAccount="currentAccount"></router-view>
</template>

<script setup>


const {currentAccount} = defineProps(['currentAccount'])
</script>

<style lang="scss" scoped>

</style>
