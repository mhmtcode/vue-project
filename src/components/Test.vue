<script setup lang="ts">
import { ref } from 'vue'
import { add, tr,yazi } from './test.ts'

const a = ref(0)
const b = ref(0)
const resultToplam = ref(0)

const ay = ref<string | null>(null)
const by = ref<string | null>(null)
const resultYazi = ref<string | null>(null)

function hesapla() {
  const sonuc = add(a.value, b.value)
  resultToplam.value = sonuc.result
}

function hesaplaYazi() {
  const sonuc = yazi(ay.value, by.value)
  resultYazi.value = sonuc.result
}
</script>


<template>
  <div>
    <br>
    <h1 class="green">Testgdfgdfgdf</h1>
    <p>{{ tr }}</p>
  <input v-model.number="a" type="number" placeholder="a değeri" />
  <input v-model.number="b" type="number" placeholder="b değeri" />
  <button @click="hesapla">Topla</button>
  <p v-if="resultToplam > 0">Sonuç: {{ resultToplam }}</p>
  <br>
  <br>
  <hr>
  <br>
  <input v-model.number="ay" type="string" placeholder="a yaziisi" />
  <input v-model.number="by" type="string" placeholder="b yaziisi" />
  <button @click="hesaplaYazi">yaz</button>
 
  <p v-if="resultYazi"!=null> {{ resultYazi }}</p>
  
  </div>
</template>
