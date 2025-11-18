<template>
  <div class="max-w-4xl mx-auto mt-10 px-4">
    <h1 class="text-3xl font-bold text-coca-red mb-6 text-center">Cidades do Brasil</h1>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="cidade in cidades"
        :key="cidade.id"
        class="p-4 border border-coca-red rounded shadow bg-coca-white hover:bg-coca-gray-light transition"
      >
        <h2 class="text-xl font-bold text-coca-red">{{ cidade.nome }}</h2>
        <p class="text-gray-600">{{ cidade.estado }}</p>
        <p class="text-sm text-gray-500 mt-2">População: {{ cidade.populacao.toLocaleString() }}</p>
        <p class="text-sm text-gray-500">Região: {{ cidade.regiao }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Cidade {
  id: number
  nome: string
  estado: string
  populacao: number
  regiao: string
}

const cidades = ref<Cidade[]>([
  { id: 1, nome: 'São Paulo', estado: 'SP', populacao: 12396372, regiao: 'Sudeste' },
  { id: 2, nome: 'Rio de Janeiro', estado: 'RJ', populacao: 6775561, regiao: 'Sudeste' },
  { id: 3, nome: 'Brasília', estado: 'DF', populacao: 3094325, regiao: 'Centro-Oeste' },
  { id: 4, nome: 'Salvador', estado: 'BA', populacao: 2900319, regiao: 'Nordeste' },
  { id: 5, nome: 'Fortaleza', estado: 'CE', populacao: 2703391, regiao: 'Nordeste' },
  { id: 6, nome: 'Belo Horizonte', estado: 'MG', populacao: 2530701, regiao: 'Sudeste' },
  { id: 7, nome: 'Manaus', estado: 'AM', populacao: 2255903, regiao: 'Norte' },
  { id: 8, nome: 'Curitiba', estado: 'PR', populacao: 1963726, regiao: 'Sul' },
  { id: 9, nome: 'Recife', estado: 'PE', populacao: 1661017, regiao: 'Nordeste' },
])
</script>

<style scoped>
</style>
