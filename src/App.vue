<script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'
import { ref, computed } from 'vue'
import Test from './components/Test.vue';
import Testdeneme from './components/testdeneme.vue'
const numaram = ref(0)
const users = ref([
  { name: 'Mehmet', active: false, age: 25 },
  { name: 'Ali', active: true, age: 30 },
  { name: 'Veli', active: false, age: 35 },
  { name: 'Ayşe', active: false, age: 28 },
  { name: 'Fatma', active: true, age: 32 }
])
const activeUsers = computed(() => {
  return users.value.filter(x => x.age>30 && x.active)
})

function test() {
  console.log('test Denememe')

}

function arttir() {
  numaram.value++;
}
function azalt() {
  numaram.value--;
}
function reset() {
  numaram.value = 0;
}

</script>

<template>
  <header>
    <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />

  </header>
  <div class="wrapper">
    <!-- <HelloWorld msg="You Mehmet!" /> -->
    <h1 class="green" :class="{ 'oronge': numaram > 2 && numaram < 4, 'red': numaram > 4, 'white': numaram > 7 }">
      {{ numaram }}
    </h1>
    <div class="buttondiv">
      <button :disabled="numaram > 9" @click="arttir">+</button>
      <button :disabled="numaram === 0" @click="azalt">-</button>
      <button @click="reset">Reset</button>
    </div>
    <p>{{ numaram == 0 ? 'Lutfen bir sayi girin' : 'Sayi girildi' }}</p>
    <p v-if="numaram > 9">Sayi 9'dan buyuk</p>
  </div>
  <div>
    <ul>
      <li v-for="user in activeUsers" :key="user.name">
        {{ user.name }} ({{ user.age }})
      </li>
    </ul>
  </div>
  <div>
    <Test />
    <p>{{ numaram }}</p>
    <button @click="test">Test</button>
    
      <Testdeneme />
  </div>

</template>

<style scoped>
header {
  display: flex;
  place-items: center;
  padding-right: calc(var(--section-gap) / 2);
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}


.logo {
  margin: 0 2rem 0 0;
}

.wrapper {
  flex: 1;
  /* ekleneni bu */
  display: grid;
  justify-content: center;
  align-items: center;

}

.buttondiv {
  display: flex;
  justify-content: center;
  gap: 1rem;
}
</style>
