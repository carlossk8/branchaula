<script setup lang="ts">
import { ref } from 'vue'

const cep = ref('')
const resultado = ref<any>(null)
const carregando = ref(false)
const erro = ref('')

async function buscarCep() {
  erro.value = ''
  resultado.value = null
  if (!cep.value.match(/^\d{8}$/)) {
    erro.value = 'Digite um CEP válido (apenas números, 8 dígitos)'
    return
  }
  carregando.value = true
  try {
    const res = await fetch(`https://viacep.com.br/ws/${cep.value}/json/`)
    const data = await res.json()
    if (data.erro) {
      erro.value = 'CEP não encontrado.'
    } else {
      resultado.value = data
    }
  } catch (e) {
    erro.value = 'Erro ao buscar o CEP.'
  }
  carregando.value = false
}
</script>

<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300">
    <div class="bg-white p-8 rounded shadow w-full max-w-md flex flex-col items-center">
      <h1 class="text-2xl font-bold mb-6 text-blue-700">Buscar CEP</h1>
      <input
        v-model="cep"
        type="text"
        maxlength="8"
        placeholder="Digite o CEP (apenas números)"
        class="border border-blue-300 rounded px-4 py-2 mb-4 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        @click="buscarCep"
        :disabled="carregando"
        class="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition w-full mb-4"
      >
        {{ carregando ? 'Buscando...' : 'Pesquisar' }}
      </button>
      <div v-if="erro" class="text-red-500 mb-2">{{ erro }}</div>
      <div v-if="resultado" class="w-full mt-4">
        <h2 class="text-lg font-semibold text-blue-800 mb-2">Resultado:</h2>
        <div class="bg-blue-50 p-4 rounded">
          <p><span class="font-bold">CEP:</span> {{ resultado.cep }}</p>
          <p><span class="font-bold">Logradouro:</span> {{ resultado.logradouro }}</p>
          <p><span class="font-bold">Bairro:</span> {{ resultado.bairro }}</p>
          <p><span class="font-bold">Localidade:</span> {{ resultado.localidade }}</p>
          <p><span class="font-bold">UF:</span> {{ resultado.uf }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
