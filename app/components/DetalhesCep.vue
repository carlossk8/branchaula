<template>
  <div v-if="cep === null || cep === ''" class="p-4 border rounded shadow">
    <p class="text-gray-500">Digite o CEP acima.</p>
  </div>
  <div v-else-if="cepData" class="p-4 border rounded shadow">
    <h2 class="text-lg font-bold mb-2">Detalhes do CEP</h2>
    <ul>
      <li><strong>CEP:</strong> {{ cepData.cep }}</li>
      <li><strong>Logradouro:</strong> {{ cepData.logradouro }}</li>
      <li><strong>Complemento:</strong> {{ cepData.complemento || 'N/A' }}</li>
      <li><strong>Bairro:</strong> {{ cepData.bairro }}</li>
      <li><strong>Localidade:</strong> {{ cepData.localidade }}</li>
      <li><strong>UF:</strong> {{ cepData.uf }}</li>
      <li><strong>IBGE:</strong> {{ cepData.ibge || 'N/A' }}</li>
      <li><strong>GIA:</strong> {{ cepData.gia || 'N/A' }}</li>
      <li><strong>DDD:</strong> {{ cepData.ddd || 'N/A' }}</li>
      <li><strong>SIAFI:</strong> {{ cepData.siafi || 'N/A' }}</li>
    </ul>
  </div>
  <div v-else class="p-4 border rounded shadow">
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