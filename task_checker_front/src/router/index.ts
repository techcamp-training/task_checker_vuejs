import { createRouter, createWebHistory } from 'vue-router'
import type { User } from 'firebase/auth'
import SignIn from '../components/SignIn.vue'
import SignUp from '../components/SignUp.vue'
import Home from '../components/Home.vue'
import SearchResult from '../components/SearchResult.vue'
import { auth, onAuthStateChanged } from '../firebase'

const routes = [
  {
    path: '/',
    name: 'SignIn',
    component: SignIn,
  },
  {
    path: '/signup',
    name: 'SignUp',
    component: SignUp,
  },
  {
    path: '/home',
    name: 'Home',
    component: Home,
  },
  {
    path: '/search',
    name: 'SearchResult',
    component: SearchResult,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// ログイン中のユーザーが分かるまで待ち、受け取る
function getCurrentUser(): Promise<User | null> {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe()
      resolve(user)
    })
  })
}

router.beforeEach(async (to) => {
  const currentUser = await getCurrentUser()

  if (!currentUser && to.path !== '/' && to.path !== '/signup') {
    // ログインしていなければ、ログインのページへ移す
    return '/'
  } else if (currentUser && (to.path === '/' || to.path === '/signup')) {
    // ログインしていれば、タスクの一覧のページへ移す
    return '/home'
  } else {
    // どちらでもなければ、行き先のページをそのまま表示する
    return true
  }
})

export default router
