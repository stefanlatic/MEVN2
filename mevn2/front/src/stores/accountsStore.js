import {defineStore} from "pinia";
import {ref} from "vue";

const useAccountsStore = defineStore('accounts', () => {

    const profileUser = ref(null);

    async function getAccounts() {
        const response = await fetch('http://localhost:3000/api/accounts')
        return  await response.json();
    }

    async function getOneAccount(id) {
        return  await fetch(`http://localhost:3000/api/accounts/${id}`)
    }

    async function saveAccount(account) {
       return  await fetch('http://localhost:3000/api/accounts', {
           method: 'POST',
           headers: {
               'Content-Type': 'application/json'
           },
           body: JSON.stringify(account)
       })
    }
    async function updateAccount(id, account) {
    return await fetch(`http://localhost:3000/api/accounts/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(account)
    })
}

    return {
        getAccounts, getOneAccount, saveAccount, updateAccount
    }
});



export default useAccountsStore;