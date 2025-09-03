import { defineStore } from 'pinia';
import { ref } from 'vue';


export const useAdminStore = defineStore('isAdmin', () => {
    const isAdmin = ref<boolean>(false);
    function setIsAdmin (_isAdmin: boolean) {
        isAdmin.value = _isAdmin;
    }

    return {
        isAdmin, setIsAdmin
    }
});