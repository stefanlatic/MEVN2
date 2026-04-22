import MainLayout from '../layouts/MainLayout.vue'
import AccountsView from '../views/AccountsView.vue'
import ProfileView from '../views/ProfileView.vue'
import AddAccountsView from '../views/AddAccountsView.vue'
import EditView from '../views/EditView.vue'
import NotesView from '../views/NotesView.vue'
import NotesShow from '../views/NotesShow.vue'
import AddNotesForm from '../views/AddNotesForm.vue'


export default [
    {path: '/', component: MainLayout, children: [
            {path:"", component: AccountsView},
            {path:"create", component: AddAccountsView},
            {path:"manage/:id", component: ProfileView, children: [
                    {path: "edit", component: EditView} ,
                    {path: "notes", component: NotesView, children: [
                            {path: "", component: NotesShow},
                            {path: "add", component: AddNotesForm},
                        ]} ,
                ]},
        ]},
    {path: '/:pathMatch(.*)*', redirect: '/'}
]


