<template>
  <div v-if="cep === null || cep === ''" class="p-4 border border-coca-gray-medium rounded shadow bg-coca-white">
    <p class="text-gray-500">Digite o CEP acima.</p>
  </div>
  <div v-else-if="cepData" class="p-4 border border-coca-red rounded shadow bg-coca-white">
    <h2 class="text-lg font-bold mb-2 text-coca-red">Detalhes do CEP</h2>
    <ul>
      <li><strong class="text-coca-red">CEP:</strong> {{ cepData.cep }}</li>
      <li><strong class="text-coca-red">Logradouro:</strong> {{ cepData.logradouro }}</li>
      <li><strong class="text-coca-red">Complemento:</strong> {{ cepData.complemento || 'N/A' }}</li>
      <li><strong class="text-coca-red">Bairro:</strong> {{ cepData.bairro }}</li>
      <li><strong class="text-coca-red">Localidade:</strong> {{ cepData.localidade }}</li>
      <li><strong class="text-coca-red">UF:</strong> {{ cepData.uf }}</li>
      <li><strong class="text-coca-red">IBGE:</strong> {{ cepData.ibge || 'N/A' }}</li>
      <li><strong class="text-coca-red">GIA:</strong> {{ cepData.gia || 'N/A' }}</li>
      <li><strong class="text-coca-red">DDD:</strong> {{ cepData.ddd || 'N/A' }}</li>
      <li><strong class="text-coca-red">SIAFI:</strong> {{ cepData.siafi || 'N/A' }}</li>
    </ul>
  </div>
  <div v-else class="p-4 border border-coca-gray-medium rounded shadow bg-coca-white">
    <p class="text-gray-500">Nenhum detalhe disponível para o CEP.</p>
  </div>
</template>

<script setup lang="ts">
import type { CepData } from '../types/cep'

// Define as props para receber o CEP e os dados
defineProps<{ 
  cep: string | null
  cepData: CepData | null
}>()
</script>

<style scoped>
ul {
  list-style: none;
  padding: 0;
}
li {
  margin-bottom: 0.5rem;
}
</style>